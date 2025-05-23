


const login_btn = document.getElementById('login-btn');

login_btn.addEventListener('click', async function (event) {
                event.preventDefault();

                const username = document.querySelector('input[placeholder="Nom d\'utilisateur"]').value;
                const password = document.querySelector('input[placeholder="Mot de passe"]').value;

                console.log(username, password)
            try {
                // On fait ensuite un fetch sur l'api pour s'authentifier
                result = await fetch('http://localhost:3000/api/auth/login', {
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    method: 'POST',
                    body: JSON.stringify({
                        username: username,
                        password: password
                    })
                });

            }
            catch (e) {
                console.error(e);
                return;
            }
            try {
                if (result.ok) {
                    // Si tout s'est bien passé
                    result = await result.json();
                    // Et que l'authentification s'est bien passée
                    if (result.success) {
                        // on passe à la page d'administration
                        context.user = username;
                        sessionStorage.setItem("user", context.user);
                        page('/admin');
                    }
                    else {
                        // Sinon on réaffiche la page avec quelques infos pour expliquer ce qui n'a pas marché
                        renderLoginPage({...context, username, password, message: result.message});
                    }
                }
            }
            catch (e) {
                console.error(e);
                return;
            }
            });

