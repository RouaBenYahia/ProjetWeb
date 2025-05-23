async function getLoggedInUser() {
  const res = await fetch('http://localhost:3000/api/users/me', { credentials: 'include' });
  const data = await res.json();
  return data.success ? data.user : null;
}

window.addEventListener("DOMContentLoaded", async () => {
  const user = await getLoggedInUser();
  if (!user) {
    window.location.href = "connexion.html";
    return;
  }

  document.querySelector("form").addEventListener("submit", (event) => GererActivite(event, user));
});

async function GererActivite(event, user) {
  event.preventDefault();
  const form = event.target;

  // récupération des valeurs du form
  const titre = form.querySelector('input[placeholder="Titre"]').value.trim();
  const description = form.querySelector('input[placeholder="Description"]').value.trim();
  const lieu = form.querySelector('input[placeholder="Lieu"]').value.trim();
  const nbPlaces = form.querySelector('input[placeholder="Nombre de places disponibles"]').value.trim();
  const prix = form.querySelector('input[placeholder="Prix"]').value.trim();
  const type = form.querySelector('input[placeholder="type"]').value.trim();
  const date = form.querySelector('input[placeholder="Date"]').value.trim();
  const image = form.querySelector('input[type="file"]').value.trim();

  // validation
  if(!titre || !description || !lieu || isNaN(nbPlaces) || !prix || !date){
      alert("veuillez remplir tous les  champs");
      return;
  }

  // création de l'objet activité
  const activity = {
      titre : titre,
      description : description,
      lieu : lieu,
      slots: nbPlaces,
      prix: prix,
      type : type,
      date : date,
      image : image,
      organisateur_id: user.id // récupéré depuis l'utilisateur connecté
  };

  // Envoi à l’API backend
  fetch("/api/activities", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(activity)
  })
  .then(res => {
    if (!res.ok) throw new Error("Erreur réseau");
    return res.json();
  })
  .then(data => {
    alert("Activité créée avec succès !");
    form.reset();
  })
  .catch(err => {
    console.error(err);
    alert("Erreur lors de la création de l'activité.");
  });
}
