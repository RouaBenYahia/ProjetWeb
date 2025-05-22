/* eslint-env node */
'use strict';

// Ce module nodejs gère l'API de notre site
// Il définit l'ensemble des routes (relative à "/api") corresponant aux 
// points d'entrée de l'API

// Expressjs
const express = require('express');
// Notre module nodejs d'accès simplifié à la base de données
const dbHelper = require('./dbhelper.js');

// Comme c'est un module nodejs il faut exporter les fonction qu'on veut rendre publiques
// ici on n'exporte qu'ne seule fonction (anonyme) qui est le "constructeur" du module
// Cette fonction prend en paramètre un objet "passport" pour la gestion de l'authentification 
module.exports = (passport) => {
    const app = express();

    // Point d'entrée permettant de récupérer la liste des albums d'un artiste
    // Pas besoin d'authentification pour accéder aux albums on n'utilise pas passport ici
    /*app.get('/artist/:artist_id/albums', function (req, res, next) {
        dbHelper.artists.byId(req.params.artist_id).albums.then(
            albums => {
                res.set('Content-type', 'application/json');
                res.send(JSON.stringify(albums));
            },
            err => {
                next(err);
            },
        );
    });*/

    // Point d'entrée permettant de récupérer la liste des artistes
    // Pas besoin d'authentification pour accéder aux albums on n'utilise pas passport ici
    /*app.get('/artists', function (req, res, next) {
        dbHelper.artists.all().then(
            artists => {
                res.set('Content-type', 'application/json');
                res.send(JSON.stringify(artists));
            },
            err => {
                next(err);
            },
        );
    });*/

app.post('/auth/register', function (req, res, next) {
    const data = req.body;
    const nom = data.nom;
    const prenom = data.prenom;
    const username = data.username;
    const password = data.password;
    const age = data.age;
    const centre_interets = data.centre_interets;
    const date_creation = new Date().toISOString();

    dbHelper.register.addUser(nom, prenom, username, password, age, centre_interets, date_creation)
        .then(result => {
            res.status(201).json({ success: true, user: result });
        })
        .catch(err => {
            next(err); 
        });
});


// il faut deja etre connecte 
function ensureAuthenticated(req, res, next) {
    if (req.isAuthenticated()) {
        return next();
    }
    res.status(401).json({ success: false, message: 'Not authenticated' });
}

app.get('/users/me', ensureAuthenticated, (req, res) => {
    const userId = req.user.id;
    dbHelper.users.byId(userId)
        .then(user => {
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            res.json({ success: true, user });
        })
        .catch(err => {
            console.error(err);
            res.status(500).json({ success: false, message: 'Database error' });
        });
});

app.get('/activities',ensureAuthenticated,(req,res)=>{
    
})



    // Exemple de point d'entré (qui ne fait rien d'intressant) de l'api
    // qui nécessite une authentification.
    // C'est le "require('connect-ensure-login').ensureLoggedIn()" qui vérifie
    // que l'utilisateur est bien authentifié. Si ce n'est pas le cas il sera redirigé
    // vers la page de login
    app.get('/whoami',
        async function (req, res) {
            if( req.isAuthenticated()){
                const user = await dbHelper.users.byId(req.session.passport.user);
                // On renvoie l'id de l'utilisateur qui a effectué la requête
                // (et qui est stocké dans la session de l'utilisateur lorsqu'il est authentifié)
                res.json({ id : req.session.passport.user, username: user.username });
            }
            else{
                res.sendStatus(401); // unauthorized
            }
            
        })
    ;


    // Authentification pour accéder aux parties privées de l'api (on n'en a pas dans cet exemple)
    // et aux templates privés
    // C'est ici qu'on utilise passport pour créer une session utilisateur
    app.post('/auth/login', function (req, res, next) {
        if (!req.body.username) {
            return res.send({success: false, message: 'empty username'});
        }
        if (!req.body.password) {
            return res.send({success: false, message: 'empty password'});
        }
        passport.authenticate('local', function (err, user) {
            if (err) {
                return next(err); // will generate a 500 error
            }
            if (!user) {
                return res.send({succes: false, message: 'authentication failed'});
            }
            req.login(user, function (err) {
                if (err) {
                    return next(err);
                }
                return res.send({success: true, message: 'authentication succeeded'});
            });
        })(req, res, next);
    });


    

    return app;
}
