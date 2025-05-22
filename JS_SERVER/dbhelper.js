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
const get = sql => 
    new Promise((resolve, reject) => 
        db.get(sql, (err, rows) => err ? reject(err) : resolve(rows))
);

const all = sql => 
    new Promise((resolve, reject) => 
        db.all(sql, (err, rows) => err ? reject(err) : resolve(rows))
);


module.exports.users = {
    byUsername: pseudo => get(`select * from Utilisateur where pseudo = '${pseudo}';`),
    byId: id => get(`select * from Utilisateur where id = ${id};`),
    byName: (lastName, firstName) => get(`select * from Utilisateur where nom='${lastName}' and prenom='${firstName}';`),
    all: () => all('select * from Utilisateur;'),

    // Méthode pour ajouter un utilisateur
    addUser: async (nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) => {

        // Hachage du mdp
        const hashedPassword = await hashManager.hash(mot_de_passe);
        const usernameAlreadyExists = await get(`select * from Utilisateur where pseudo="${pseudo}";`)
        
        const query = `INSERT INTO Utilisateur(nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) 
                        VALUES ("${nom}", "${prenom}", "${pseudo}", "${hashedPassword}", "${email}", ${age}, "${centre_interet}");`;

        return usernameAlreadyExists ? null : get(query);
    }
};


module.exports.activites = {
    all: () => all('select * from Activite'),
    byId: id => get(`select * from Activite where id = ${id};`),

    addActivite: (titre, desc, lieu, slots, prix, date, organisateur_id) => {
        const query = `INSERT INTO Activite(titre, description, lieu, slots, prix, date, organisateur_id) 
                        VALUES ("${titre}", "${desc}", "${lieu}", "${slots}", "${prix}", "${date}", "${organisateur_id}");`;

        return get(query);
    },

    update: (id, fields) => {
        const entries = Object.entries(fields);

        const setClause = entries.map((key, value) => `${key} = ${value}`).join(', ');
        const query = `UPDATE Activite SET (${setClause}) WHERE id = ${id};`;


        return get(query);
    },

    delete: id => get(`DELETE FROM Activite WHERE id ='${id}'`),
    getHistory : id => get(`select * from MessageChat WHERE activite_id='${id}' ORDER BY date_envoi;`),
    sendMessage : (id,auteur_id,contenu) => get(`insert into MessageChat (auteur_id,activite_id,contenu) values('${id}','${auteur_id}','${contenu}');`),

    getNote:(activite_id)=> get(`SELECT * FROM NoteActivite WHERE activite_id='${activite_id}';`)
   
};




module.exports.registrations = {
    addRegistration: (utilisateur_id, activite_id) => 
        get(`INSERT INTO InscriptionActivite 
             (utilisateur_id, activite_id, statut)
             VALUES ('${utilisateur_id}', '${activite_id}', 'en_attente');`),

    byId:(id)=> all(`SELECT * FROM InscriptionActivite WHERE activite_id='${id}';`),
    checkRegisteration: (id, statut) =>
        get(`UPDATE InscriptionActivite SET statut='${statut}', date_traitement=CURRENT_TIMESTAMP WHERE id=${id};`),
    delete : (id)=> get(`DELETE FROM InscriptionActivite WHERE id='${id}' AND statut='en_attente';`)
};


module.exports.ratings ={
    soumettrenote:(utilisateur_id,activite_id,note,commentaire)=>
        get(`INSERT INTO NoteActivite (utilisateur_id,activite_id,note,commentaire) VALUES('${utilisateur_id}', '${activite_id}', '${note}','${commentaire}');`),
}


module.exports.notifications={
    byId:(utilisateur_id) => run (`SELECT * FROM Notification WHERE utilisateur_id='${utilisateur_id}' ORDER BY date_notif DESC;`)
}

module.exports.follows = {
    suivreorganisateur:(utilisateur_id,organisateur_id)=>
        get(`INSERT INTO SuiviOrganisateur(utilisateur_id,organisateur_id) VALUES ('${utilisateur_id}','${organisateur_id}');`),

    sedesabonner:(utilisateur_id,organisateur_id) =>
        get(`DELETE FROM SuiviOrganisateur WHERE utilisateur_id='${utilisateur_id}' AND organisateur_id='${organisateur_id}';`)

}




