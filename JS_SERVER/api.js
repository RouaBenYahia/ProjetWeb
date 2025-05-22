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
                if(result) res.status(201).json({ success: true});
                else res.status(400).json({ success: false});
            })
            .catch(err => next(err));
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
        const  lieu = req.body.lieu;
        const slots = req.body.slots;
        const price = req.body.price;
        const date_time = req.body.date_time;
        const type = req.body.type;
        
        
        dbHelper.activites.all()
            .then(liste => res.status(200).json(liste))
            .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
        const titre = req.body.titre;
        const desc = req.body.description;
        const lieu = req.body.lieu;
        const slots = req.body.slots;
        const prix = req.body.prix;
        const date = req.body.date;
        const organisateur_id = req.body.organisateur_id;
        
        dbHelper.activites.addActivites(titre, desc, lieu, slots, prix, date, organisateur_id)
            .then(result => res.status(201).json({ success: true, user: result }))
            .catch(err => next(err));
    });

    app.put('/activities/:id',ensureAuthenticated,(req,res)=>{
        const id= req.params.id;
        const titre= req.body.titre;
        const description = req.body.description;
        const  lieu = req.body.lieu;
        const slots = req.body.slots;
        const price = req.body.price;
        const date_time = req.body.date_time;
        const type = req.body.type;
        const image = req.body.type;

        dbHelper.activites.updateById()
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })

    app.delete('/activities/:id',ensureAuthenticated,(req,res)=>{
        const id = decodeURI(req.params.id);
        dbHelper.activites.SupprimerbyId(id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })

     app.post('/registrations',ensureAuthenticated,(req,res)=>{
         const utilisateur_id=req.body.utilisateur_id;
        const activite_id = req.body.activite_id;
        dbHelper.registrations.update(utilisateur_id,activite_id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })

    app.get('/activities/:id/registrations',ensureAuthenticated,(req,res)=>{
        const id = decodeURI(req.params.id);
        dbHelper.registrations.getActiviteById(id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.put('/registrations/:id',ensureAuthenticated,(req,res)=>{
        const id = decodeURI(req.params.id);
        const activite_id= req.params.activite_id;
        dbHelper.registrations.validerourefuser(id,activite_id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.delete('/registrations/:id',ensureAuthenticated,(req,res)=>{
        const id = decodeURI(req.params.id);
        dbHelper.registrations.supprimer(id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.get('/activities/:id/message',ensureAuthenticated,(req,res)=>{
        const id = decodeURI(req.params.id);
        dbHelper.activites.historiquechat(id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })

    app.post('/activities/:id/message',ensureAuthenticated,(req,res)=>{
        const id = decodeURI(req.params.id);
        const auteur_id = req.body.auteur_id;
        const contenu = req.body.contenu;
        dbHelper.activites.envoyermessage(id,auteur_id,contenu)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });

    })
    app.get('/ratings',ensureAuthenticated,(req,res)=>{
        const utilisateur_id=req.body.utilisateur_id;
        const activite_id= req.body.activity_id;
        const note = req.body.note;
        const commentaire = req.body.commentaire;
        dbHelper.ratings.soumettrenote(utilisateur_id,activite_id,note,commentaire)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.get('/activities/:id',ensureAuthenticated,(req,res)=>{
        const activite_id=decodeURI(req.params.id);
        dbHelper.activites.recupererNote(activite_id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.get('/notifications',(req,res)=>{
        const utilisateur_id = req.body.utilisateur_id;
        dbHelper.notifications.byId(utilisateur_id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.post('/follows',(req,res)=>{
        const utilisateur_id =req.body.utilisateur_id;
        const organisateur_id = req.body.organisateur_id;
        dbHelper.follows.suivreorganisateur( utilisateur_id,organisateur_id )
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })

    app.delete('/follows',(req,res)=>{
        const utilisateur_id =req.body.utilisateur_id;
        const organisateur_id = req.body.organisateur_id;
        dbHelper.follows.sedesabonner(utilisateur_id,organisateur_id)
        .then(resultat=>res.status.json(resultat))
        .catch(err => {
                console.error(err);
                res.status(500).json({ success: false, message: 'Database error' });
            });
    })





    


    

    return app;
}
