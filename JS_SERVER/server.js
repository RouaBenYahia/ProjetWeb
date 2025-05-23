/* eslint-env node */
'use strict';

// Ceci est notre scirpt principal, celui qui va lancer le serveur web

// imports d'express
const express = require('express');
const path = require('path');
const app = express();
// et de nos modules à nous !
const api = require('./api.js');
const auth = require('./auth.js');
app.use(express.json());

// on met en place une authentification valide pour toute le site
const passport = auth(app);

// l'api d'accès aux données sera disponible sous la route "/api"
app.use('/api', api(passport));

// Le contenu statique public sera lu à partir du repertoire 'public'
app.use('/public', express.static(path.join(__dirname, '..', 'public')));

// Le contenu statique privé sera lu à partir du repertoire 'private'
// dans cet exemple, il s'agit des templates de la partie admin
// on vérifie ici que l'utilisateur est bien authentifié et on renvoie un template qui 
// demande de d'authentifier si ça n'est pas le cas
app.use('/private',
    require('connect-ensure-login').ensureLoggedIn('../public/templates/unauthorized.mustache'),
    express.static('private')
);

// Pour toutes les autres url (catch all) on renverra l'index.html
// c'est le routeur coté client qui fera alors le routing
app.use(function (req, res) {
    res.sendFile(path.join(__dirname, '..', 'public', 'index.html'));
});


// Lancement du serveur web
var port = 'PORT' in process.env ? process.env.PORT : 8080;
const server = app.listen(port, function () {
    console.log('My app is listening at http://127.0.0.1:%s', port);
});
