import fetch from 'node-fetch';
import fetchCookie from 'fetch-cookie';
import { CookieJar } from 'tough-cookie';

const cookieJar = new CookieJar();
const fetchWithCookies = fetchCookie(fetch, cookieJar);

const BASE_URL = 'http://localhost:3000/api';

async function registerUser() {
    const res = await fetchWithCookies(`${BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            nom: 'Test',
            prenom: 'User',
            username: 'testuser',
            password: 'testpass',
            email: 'test@example.com',
            age: 30,
            centre_interets: 'dev'
        }),
    });
    const data = await res.json();
    console.log(' ---- Register user ---\n', data);
}

async function loginUser() {
    const res = await fetchWithCookies(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: 'testuser',
            password: 'testpass'
        }),
    });
    const data = await res.json();
    console.log('\n---- Login user: -----\n', data);
}

async function getMe() {
    const res = await fetchWithCookies(`${BASE_URL}/users/me`);
    const data = await res.json();
    console.log('\n------Me -------\n', data);
}



async function listActivities() {
    const res = await fetchWithCookies(`${BASE_URL}/activities`);
    const data = await res.json();
    console.log('\n---- liste activites ------\n', data);
}

async function activityById(id) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${id}`);
    const data = await res.json();
    console.log(`\n---- activites par id : ${id}------\n`, data);
}

async function addActivity() {
    const res = await fetchWithCookies(`${BASE_URL}/activities`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            titre: 'Test Activity',
            description: 'Description test',
            lieu: 'Paris',
            slots: 10,
            prix: 0,
            date: '2025-12-31',
            type: 'Workshop',
            image: 'http://example.com/image.jpg',
            organisateur_id: 1
        }),
    });
    const data = await res.json();
    console.log('\n-------Add activity-------\n', data);
}

async function updateActivity(id) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            champsAModifier: { slots: 20 , titre: 'Nom modifié !'}
        }),
    });
    const data = await res.json();
    console.log('\n-------Update activity-------\n', data);
}

async function deleteActivity(id) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${id}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
    });
    const data = await res.json();
    console.log('\n-------Delete activity-------\n', data);
}

async function addRegistration(utilisateur_id, activite_id) {
    const res = await fetchWithCookies(`${BASE_URL}/registrations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utilisateur_id, activite_id }),
    });
    const data = await res.json();
    console.log('Add registration:', data);
    return data;
}

async function listRegistrations(activity_id) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${activity_id}/registrations`);
    const data = await res.json();
    console.log('List registrations:', data);
    return data;
}

async function updateRegistration(id, statut) {
    const res = await fetchWithCookies(`${BASE_URL}/registrations/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ activite_id: statut }), // attention au paramètre côté API (tu devrais vérifier)
    });
    const data = await res.json();
    console.log('Update registration:', data);
    return data;
}

async function deleteRegistration(id) {
    const res = await fetchWithCookies(`${BASE_URL}/registrations/${id}`, {
        method: 'DELETE',
    });
    const data = await res.json();
    console.log('Delete registration:', data);
    return data;
}

async function getMessages(activity_id) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${activity_id}/message`);
    const data = await res.json();
    console.log('Messages:', data);
    return data;
}

async function sendMessage(activity_id, auteur_id, contenu) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${activity_id}/message`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ auteur_id, contenu }),
    });
    const data = await res.json();
    console.log('Send message:', data);
    return data;
}

async function submitRating(utilisateur_id, activite_id, note, commentaire) {
    // Attention : ta route ratings est en GET mais fait un INSERT, pas idéal !
    const res = await fetchWithCookies(`${BASE_URL}/ratings`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utilisateur_id, activite_id, note, commentaire }),
    });
    const data = await res.json();
    console.log('Submit rating:', data);
    return data;
}

async function getActivityNote(activite_id) {
    const res = await fetchWithCookies(`${BASE_URL}/activities/${activite_id}`);
    const data = await res.json();
    console.log('Activity note:', data);
    return data;
}

async function getNotifications(utilisateur_id) {
    const res = await fetchWithCookies(`${BASE_URL}/notifications`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utilisateur_id }),
    });
    const data = await res.json();
    console.log('Notifications:', data);
    return data;
}

async function followOrganisateur(utilisateur_id, organisateur_id) {
    const res = await fetchWithCookies(`${BASE_URL}/follows`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utilisateur_id, organisateur_id }),
    });
    const data = await res.json();
    console.log('Follow:', data);
    return data;
}

async function unfollowOrganisateur(utilisateur_id, organisateur_id) {
    const res = await fetchWithCookies(`${BASE_URL}/follows`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ utilisateur_id, organisateur_id }),
    });
    const data = await res.json();
    console.log('Unfollow:', data);
    return data;
}

async function testUser() {
    console.log("\n########## TEST USER ##########")
    try {
        await registerUser();
        await loginUser();
        await getMe()
    } catch (error) {
        console.error(error);
    }
}

async function testActivites() {
    try {
        await addActivity();
        await addActivity();
        await listActivities();

        await updateActivity(2); // Modifier la 2
        await deleteActivity(1); // Supprimer la première acitivité
        await activityById(2);
    

    } catch (error) {
        console.error(error);
    }
}
async function testRegistrations(){
    try{
        //await addRegistration(1,2);
        await listRegistrations(2);
        await updateRegistration(19, "aucune idee") ;

       

    }
    catch (error) {
        console.error(error);
    }
}

async function runTests() {
    try {
        await testUser();
        await testActivites();
        await testRegistrations();

    } catch (error) {
        console.error(error);
    }
}

runTests();





/* async function runTests() {
    try {
        // Test registrations
        await addRegistration(me.id, lastActivityId);
        await listRegistrations(lastActivityId);

        // Ici tu dois adapter la mise à jour selon ta logique d’API, exemple :
        await updateRegistration(1, 'valide'); // attention, ton updateRegistration semble incorrect côté serveur

        await deleteRegistration(1);

        await getMessages(lastActivityId);
        await sendMessage(lastActivityId, me.id, 'Hello world!');

        await submitRating(me.id, lastActivityId, 5, 'Super activité');

        await getActivityNote(lastActivityId);

        await getNotifications(me.id);

        await followOrganisateur(me.id, 1); // 1 = organisateur_id fictif
        await unfollowOrganisateur(me.id, 1);

        console.log('Tous les tests ont été effectués');
    } catch (err) {
        console.error('Erreur pendant les tests:', err);
    }
}

runTests(); */
