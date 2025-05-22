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
        const usernameAlreadyExists = await get(`select * from Utilisateur where pseudo="${pseudo}"`)
        
        const query = `INSERT INTO Utilisateur(nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) 
                        VALUES ("${nom}", "${prenom}", "${pseudo}", "${hashedPassword}", "${email}", ${age}, "${centre_interet}")`;

        return usernameAlreadyExists ? null : await get(query);
    }
};


module.exports.activites = {
    all: () => all('select * from Activite'),
    byId: id => get(`select * from Activite where id = ${id};`),
    updateById: (id, { titre, description, lieu, slots, price, date_time }) => get(
            `UPDATE Activite 
             SET titre = '${titre}', description = '${description}', lieu = '${lieu}', slots = '${slots}', price = '${price}', date_time = '${date_time}'
             WHERE id = '${id}'`),
    supprimerById:id => get(`delete * from Activite where id = ${id};`)       
};



module.exports.activites={
    
}