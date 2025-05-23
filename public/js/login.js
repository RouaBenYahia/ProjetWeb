


const login_btn = document.getElementById('login-btn');

login_btn.addEventListener('click', async function (event) {
                event.preventDefault();

                const username = document.querySelector('input[placeholder="Nom d\'utilisateur"]').value;
                const password = document.querySelector('input[placeholder="Mot de passe"]').value;

                console.log(username, password)
            try {
                // On fait ensuite un fetch sur l'api pour s'authentifier
                fetch('http://localhost:3000/api/auth/register', {
                    method: 'POST',
                    credentials: 'include',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                      nom: 'Dupont',
                      prenom: 'Alice',
                      username: 'alice01',
                      password: 'motdepasse1',
                      email: 'alice@example.com',
                      age: 25,
                      centre_interets: 'lecture'
                    })
                  })
                  .then(res => res.json())
                  .then(data => window.location.href = '../pages/Acceuil.html');

            }
            catch (e) {
                console.error(e);
                return;
            }

            });

