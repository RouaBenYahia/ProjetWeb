/* eslint-env node */
'use strict';  
const fs = require('fs');
const hashManager = require('./hashManager.js'); 
const { runInContext } = require('vm');

// Ce modules fournit quelques fonction pour simplifier l'accès
// à notre base de données sqlite

const createDb = () => {
    // try to read the file createDB.sql
    fs.readFile('./DATABASE/createDB.sqlite', (err, data) => {
        if (err) {
            console.error(err + '\n' + 'Could not read createDB.sql. Cannot create database. Aborting.');
            require('process').exit(-1);
        }
        // populate the database with the content of createDB.sql
        db.exec(data.toString(), (err) => {
            if (err) {
                console.error(err + '\n' + 'Could not create and fill the database. Aborting.');
                require('process').exit(-1);
            }
        });
    });
};

const sqlite3 = require('sqlite3').verbose();
const needCreate = !require('fs').existsSync('./DATABASE/Database.db');

const db = new sqlite3.Database('./DATABASE/Database.db', sqlite3.OPEN_CREATE | sqlite3.OPEN_READWRITE, function (err) {
    if (err) {
        console.error(err + '\n' + 'Could not open or create the database. Aborting.');
        console.log(err);
        require('process').exit(-1);
    }
    if (needCreate) {
        createDb();
    }
});

// Rend la fonction get de l'api sqlite compatible avec les promesses
const get = (sql, params = []) => 
    new Promise((resolve, reject) => 
        db.get(sql, params, (err, rows) => err ? reject(err) : resolve(rows))
);

const all = (sql, params = []) => 
    new Promise((resolve, reject) => 
        db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows))
);

const run = (sql, params = []) => 
  new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
        if (err) {
            return reject(err);
        } else {
            resolve(this.changes);
        }
    });
});



module.exports.users = {
    byUsername: pseudo => get(`SELECT * FROM Utilisateur WHERE pseudo = ?;`, [pseudo]),
    byId: id => get(`SELECT * FROM Utilisateur WHERE id = ?;`, [id]),
    byName: (lastName, firstName) => get(`SELECT * FROM Utilisateur WHERE nom = ? AND prenom = ?;`, [lastName, firstName]),
    all: () => all('SELECT * FROM Utilisateur;'),

    addUser: async (nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) => {
        const hashedPassword = await hashManager.hash(mot_de_passe);
        const usernameAlreadyExists = await get(`SELECT * FROM Utilisateur WHERE pseudo = ?;`, [pseudo]);

        if (usernameAlreadyExists) {
            return -1; // pseudo déjà utilisé
        }

        const result = await run(
            `INSERT INTO Utilisateur(nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [nom, prenom, pseudo, hashedPassword, email, age, centre_interet]
        );

        return result; // 1 si la query fonctionne et 0 si erreur
    }
};


module.exports.activites = {
    all: () => all('SELECT * FROM Activite'),
    byId: id => get(`SELECT * FROM Activite WHERE id = ?;`, [id]),

    addActivite: (titre, desc, lieu, slots, prix, date, type, image, organisateur_id) => {
        const query = `INSERT INTO Activite(titre, description, lieu, slots, prix, date, type, image, organisateur_id) 
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?);`;
        return run(query, [titre, desc, lieu, slots, prix, date, type, image, organisateur_id]);
    },

    update: (id, fields) => {
        const entries = Object.entries(fields);
        const setClause = entries.map(([key]) => `${key} = ?`).join(', ');
        const values = entries.map(([, value]) => value);

        const query = `UPDATE Activite SET ${setClause} WHERE id = ?;`;
        return run(query, [...values, id]);
    },

    delete: id => run(`DELETE FROM Activite WHERE id = ?;`, [id]),
    getHistory: id => all(`SELECT * FROM MessageChat WHERE activite_id = ? ORDER BY date_envoi;`, [id]),
    sendMessage: (id, auteur_id, contenu) => run(`INSERT INTO MessageChat (activite_id, auteur_id, contenu) VALUES (?, ?, ?);`, [id, auteur_id, contenu]),

    getNote: activite_id => get(`SELECT * FROM NoteActivite WHERE activite_id = ?;`, [activite_id])
};


module.exports.registrations = {
    addRegistration: (utilisateur_id, activite_id) => run(
        `INSERT INTO InscriptionActivite (utilisateur_id, activite_id, statut) VALUES (?, ?, 'en_attente');`,
        [utilisateur_id, activite_id]
    ),

    byId: id => all(`SELECT * FROM InscriptionActivite WHERE activite_id = ?;`, [id]),

    checkRegisteration: (id, statut) => run(
        `UPDATE InscriptionActivite SET statut = ?, date_traitement = CURRENT_TIMESTAMP WHERE id = ?;`,
        [statut, id]
    ),

    delete: id => run(
        `DELETE FROM InscriptionActivite WHERE id = ? AND statut = 'en_attente';`,
        [id]
    )
};


module.exports.ratings = {
    soumettrenote: (utilisateur_id, activite_id, note, commentaire) => run(
        `INSERT INTO NoteActivite (utilisateur_id, activite_id, note, commentaire) VALUES (?, ?, ?, ?);`,
        [utilisateur_id, activite_id, note, commentaire]
    )
};


module.exports.notifications = {
    byId: utilisateur_id => all(
        `SELECT * FROM Notification WHERE utilisateur_id = ? ORDER BY date_notif DESC;`,
        [utilisateur_id]
    )
};


module.exports.follows = {
    suivreorganisateur: (utilisateur_id, organisateur_id) => run(
        `INSERT INTO SuiviOrganisateur(utilisateur_id, organisateur_id) VALUES (?, ?);`,
        [utilisateur_id, organisateur_id]
    ),

    sedesabonner: (utilisateur_id, organisateur_id) => run(
        `DELETE FROM SuiviOrganisateur WHERE utilisateur_id = ? AND organisateur_id = ?;`,
        [utilisateur_id, organisateur_id]
    )
};
