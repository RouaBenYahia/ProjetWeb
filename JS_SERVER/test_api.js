import fetch from 'node-fetch';
import fetchCookie from 'fetch-cookie';
import { CookieJar } from 'tough-cookie';

const cookieJar = new CookieJar();
const fetchWithCookies = fetchCookie(fetch, cookieJar)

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
        })
    });

    const data = await res.json();
    console.log('Register:', data);
}

async function loginUser() {
    const res = await fetchWithCookies(`${BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            username: 'testuser',
            password: 'testpass'
        })
    });

    const data = await res.json();
    console.log('Login:', data);
}

async function getMe() {
    const res = await fetchWithCookies(`${BASE_URL}/users/me`);
    const data = await res.json();
    console.log('Me:', data);
}

async function testUser() {
    try {
        await registerUser();
        await loginUser();
        await getMe();
    } catch (err) {
        console.error('Erreur:', err);
    }
}

testUser();
