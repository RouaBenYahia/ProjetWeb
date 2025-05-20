const activites = [
      { couleur :"red", 
        nom: "Athlétisme", 
        type: "Activité de la Forme",
        image :"https://media.istockphoto.com/id/184629980/fr/photo/coureurs-%C3%A0-la-ligne-de-d%C3%A9part-sur-une-piste.jpg?s=612x612&w=0&k=20&c=5KTz6MJ6qqYD2h4VLaM2idqvkl7ufvWfWRWhMa433nU=",
        slots: [
        {
          jour: "Mercredi",
          horaires: "18:00 - 20:00",
          adresse: "Polytech",
          description : "ca va etre bien",
          organisateur: "Lucas Dubois"
        },
        {
          jour: "Jeudi",
          horaires: "12:00 - 14:00",
          adresse: "INSPE",
          description : "L’activité du jour est le saut en hauteur, rendez-vous en tenues directemement dans le gymnase car les vestiaires sont pour le moment en travaux.",
          organisateur: "Lucas Dubois"
        }
      ], emoji: "🏃"
      },

      { couleur :"green",nom: "Badminton", type: "Sport de Raquettes", emoji: "🏸" },
      { couleur :"blue",nom: "Pic-nic", type: "Loisirs extérieurs", emoji: "🧺" },
      { couleur :"yellow",nom: "Sortie au bar", type: "Loisirs extérieurs", emoji: "🍹" },
    ];

    function chargerActivites() {
  const tbody = document.getElementById("activite-list");
  tbody.innerHTML = "";

  activites.forEach((act, index) => {
    const row = document.createElement("tr");
    row.style.borderLeft = `6px solid ${act.couleur}`;
    row.innerHTML = `
      <td>${act.emoji} ${act.nom}</td>
      <td>${act.type}</td>
      <td><span class="eye-icon" data-index="${index}">👁️</span></td>
    `;
    tbody.appendChild(row);
  });

  document.querySelectorAll(".eye-icon").forEach(icon => {
    icon.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      fetchAndShowActivity(activites[index]);
    });
  });
}
    function resetFilters() {
      document.querySelectorAll("select").forEach(select => select.selectedIndex = 0);
    }

    window.onload = chargerActivites;

    async function fetchAndShowActivity(activity) {
    const fetchedActivity = await new Promise(resolve => {
      setTimeout(() => resolve(activity), 300); 
    });
    showPopup(fetchedActivity);
  }

    function showPopup(activity) {
      console.log(activity)
      // Flouter l'arrière-plan
      document.getElementById('header').classList.add('blurred');
      document.getElementById('main').classList.add('blurred');
      document.getElementById('popup-overlay').style.display = 'flex';

      // Remplir les données 
      document.getElementById('rond').style.backgroundColor = activity.couleur;
      document.getElementById('popup-title').textContent = activity.nom;
      document.getElementById('popup-image').style.backgroundImage = `url(${activity.image})`;

      const tbody = document.getElementById('popup-table-body');
      tbody.innerHTML = ""; // Reset
      activity.slots.forEach(slot => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
          <td>${slot.jour}</td>
          <td>${slot.horaires}</td>
          <td>${slot.adresse}</td>
          <td>${slot.organisateur}</td>
          <td>
            <a class="link" href="#" onclick="showMoreInfo('${encodeURIComponent(slot.description)}')">Voir plus</a>
            <button class="btn">Demander à rejoindre</button>
          </td>
        `;
        tbody.appendChild(tr);
      });
    }

    function closePopup() {
      document.getElementById('popup-overlay').style.display = 'none';
      document.getElementById('header').classList.remove('blurred');
      document.getElementById('main').classList.remove('blurred');
    }

    function showMoreInfo(encodedDescription) {
  // Flouter la popup principale
  const description = decodeURIComponent(encodedDescription);
  document.querySelector('.popup').classList.add('blurred');
  document.getElementById('more-info-overlay').style.display = 'flex';
  document.getElementById('more-info-text').textContent = description;
  }

function closeMoreInfoPopup() {
  document.getElementById('more-info-overlay').style.display = 'none';
  document.querySelector('.popup').classList.remove('blurred');
  }
