/* eslint-env node */
'use strict';

// Ce module nodejs gère l'API de notre site
// Il définit l'ensemble des routes (relative à "/api") corresponant aux 
// points d'entrée de l'API

// Expressjs
const express = require('express');
// Notre module nodejs d'accès simplifié à la base de données
const dbHelper = require('./dbhelper.js');


module.exports = (passport) => {
    const app = express();

    // il faut deja etre connecte 
    function ensureAuthenticated(req, res, next) {
        if (req.isAuthenticated()) {
            return next();
        }
        res.status(401).json({ success: false, message: 'Not authenticated' });
    }

    app.post('/auth/register', function (req, res, next) {
        const data = req.body;
        const nom = data.nom;
        const prenom = data.prenom;
        const username = data.username;
        const password = data.password;
        const email = data.email;
        const age = data.age;
        const centre_interets = data.centre_interets;

        dbHelper.users.addUser(nom, prenom, username, password, email, age, centre_interets)
            .then(result => {
                // console.log(result);
                res.status(201).json({ success: true, user: result });
            })
            .catch(err => {
                next(err); 
            });
    });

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


    app.get('/users/me', ensureAuthenticated, (req, res) => {
        const userId = req.user.id;
        dbHelper.users.byId(userId)
            .then(user => {
                if (!user) {
                    return res.status(404).json({ success: false, message: 'User not found' });
                }
                res.status(200).json({ success: true, user });
            })
            .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    });

    app.get('/activities', ensureAuthenticated, (req,res)=>{
        dbHelper.activites.all()
            .then(liste => res.status(200).json(liste))
            .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    });


    app.get('/activities/:activity_id', ensureAuthenticated, (req,res)=>{
        const activity_id = decodeURI(req.params.activity_id);
        dbHelper.activites.byId(activity_id)
            .then(liste => res.status(200).json(liste))
            .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    });


    app.post('/activities', ensureAuthenticated, (req,res)=>{
        const titre = req.body.nom;
        const desc= req.body.description;
        const lieu=
        
        dbHelper.activites.all()
            .then(liste => res.status(200).json(liste))
            .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    });

    app.put('/activities/:id',ensureAuthenticated,(req,res)=>{
        const id= req.params.id;
        const titre= req.body.titre;
        const description = req.body.description;
        const  lieu = req.body.lieu;
        const slots = req.body.slots;
        const price = req.body.price;
        const date_time = req.body.date_time;
        dbHelper.activites.updateById()
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })

    app.delete('/activities/:id',ensureAuthenticated,(req,res)=>{
        dbHelper.activites.SupprimerbyId()
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })


    


    

    return app;
}
