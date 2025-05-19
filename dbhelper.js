/* eslint-env node */
'use strict';
const fs = require('fs');

// Ce modules fournit quelques fonction pour simplifier l'accès
// à notre base de données sqlite

const createDb = () => {
    // try to read the file createDB.sql
    fs.readFile('createDB.sqlite', (err, data) => {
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
const needCreate = !require('fs').existsSync('./PolyMusic.db');
// Pas de problème pour faire un appel synchrone ici : on est dans la phase
// d'initialisation du serveur et pas dans le traitement de requêtes.
const db = new sqlite3.Database('./PolyMusic.db', sqlite3.OPEN_CREATE | sqlite3.OPEN_READWRITE, function (err) {
    if (err) {
        console.error(err + '\n' + 'Could not open or create the database. Aborting.');
        require('process').exit(-1);
    }
    if (needCreate) {
        createDb();
    }
});

// Rend la fonction get de l'api sqlite compatible avec les promesses
const get = sql => new Promise(function (resolve, reject) {
    db.get(sql, function (err, row) {
        if (err) {
            reject(err);
        }
        else {
            resolve(row);
        }
    });
});

// Idem pour la fonction all
// si vous avez besoin d'utiliser de manière asynchrone d'autres fonctions de l'api 
// sqlite (ex: pour écrire dans la base de données), vous pouvez vous inspirer de ces 
// 2 fonctions pour les rendre compatibles avec les promesses
const all = sql => new Promise(function (resolve, reject) {
    db.all(sql, function (err, rows) {
        if (err) {
            reject(err);
        }
        else {
            resolve(rows);
        }
    });
});

all("SELECT name FROM sqlite_master WHERE type='table'")
    .then(tables => console.log("Tables dans la base :", tables))
    .catch(console.error);

// get('select * from Utilisateur where pseudo="nathan123"').then(tables=>console.log(tables));


module.exports.users = {
    byUsername: pseudo => get(`select * from Utilisateur where pseudo = '${pseudo}';`),
    byId: id => get(`select * from Utilisateur where id = ${id};`),
    byName: (lastName, firstName) => get(`select * from Utilisateur where nom='${lastName}' and prenom='${firstName}';`),
    all: () => all('select * from Utilisateur;'),
    // Méthode pour ajouter un utilisateur
    addUser: (nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) => {
        return get(`INSERT INTO Utilisateur(nom, prenom, pseudo, mot_de_passe, email, age, centre_interet) 
                    VALUES ("${nom}", "${prenom}", "${pseudo}", "${mot_de_passe}", "${email}", ${age}, "${centre_interet}")`);
    }
};

/* // Ajout des utilisateurs en dur
Promise.all([
    module.exports.users.addUser("Nathan", "Domenichini", "nathan123", "mdp", "user1@example.com", 19, "JV"),
    module.exports.users.addUser("Alice", "Martin", "alice_rocks", "mdp", "user2@example.com", 20, "Cinéma"),
    module.exports.users.addUser("Bob", "Durand", "bob_the_music", "mdp", "user3@example.com", 21, "Musique"),
    module.exports.users.addUser("Claire", "Bernard", "claire_sport", "mdp", "user4@example.com", 22, "Sport"),
    module.exports.users.addUser("David", "Petit", "david_reads", "mdp", "user5@example.com", 23, "Lecture"),
    module.exports.users.addUser("Emma", "Robert", "emma_jv", "mdp", "user6@example.com", 24, "JV"),
    module.exports.users.addUser("Fabien", "Moreau", "fabien_cuisine", "mdp", "user7@example.com", 25, "Cuisine"),
    module.exports.users.addUser("Giselle", "Fournier", "giselle_photo", "mdp", "user8@example.com", 26, "Photographie"),
    module.exports.users.addUser("Hugo", "Lemoine", "hugo_jv", "mdp", "user9@example.com", 27, "JV"),
    module.exports.users.addUser("Isabelle", "Renard", "isabelle_voyage", "mdp", "user10@example.com", 28, "Voyage")
])
.then(() => {
    console.log("Les utilisateurs ont été ajoutés avec succès !");
})
.catch(console.error); */










