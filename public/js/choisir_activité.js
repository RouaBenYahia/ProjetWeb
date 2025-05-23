const typeCouleur = {
  "Sport": "#1E90FF",      
  "Art": "#FF69B4",        
  "Musique": "#32CD32",    
  "Tech": "#FFA500",       
  "Cuisine": "#8A2BE2",    
  "Loisir": "#FF4500",
};

const typeEmoji = {
  "Sport": "🏃‍♂️",
  "Art": "🎨",
  "Musique": "🎵",
  "Tech": "💻",
  "Cuisine": "🍳",
  "Loisir": "🎲",
};

const activites= [
  {
    titre: "Atelier peinture",
    description: "Un moment de création et de détente.",
    lieu: "Maison des associations",
    slots: 10,
    prix: "Gratuit",
    date: "2025-06-10 14:00",
    organisateur_id: 1,
    type: "Art",
    image: "peinture.jpg"
  },
  {
    titre: "Atelier peinture",
    description: "Un moment de création et de détente.",
    lieu: "Maison des associations",
    slots: 10,
    prix: "Gratuit",
    date: "2025-06-10 17:00",
    organisateur_id: 1,
    type: "Art",
    image: "peinture.jpg"
  },
  {
    titre: "Tournoi de foot",
    description: "Venez participer à un tournoi entre amis.",
    lieu: "Stade Chantrerie",
    slots: 22,
    prix: "2€",
    date: "2025-06-12 15:00",
    organisateur_id: 2,
    type: "Sport",
    image: "foot.jpg"
  },
  {
    titre: "Tournoi de foot",
    description: "Venez participer à un tournoi entre amis.",
    lieu: "Stade Chantrerie",
    slots: 22,
    prix: "2€",
    date: "2025-06-13 10:00",
    organisateur_id: 2,
    type: "Sport",
    image: "foot.jpg"
  },
  {
    titre: "Cours de guitare",
    description: "Initiation à la guitare acoustique.",
    lieu: "Salle Musique A12",
    slots: 8,
    prix: "5€",
    date: "2025-06-15 16:00",
    organisateur_id: 3,
    type: "Musique",
    image: "guitare.jpg"
  },
  {
    titre: "Atelier robotique",
    description: "Assembler et programmer un robot LEGO.",
    lieu: "FabLab - Polytech",
    slots: 12,
    prix: "10€",
    date: "2025-06-11 13:00",
    organisateur_id: 4,
    type: "Tech",
    image: "robotique.jpg"
  },
  {
    titre: "Atelier robotique",
    description: "Assembler et programmer un robot LEGO.",
    lieu: "FabLab - Polytech",
    slots: 12,
    prix: "10€",
    date: "2025-06-18 10:00",
    organisateur_id: 4,
    type: "Tech",
    image: "robotique.jpg"
  },
  {
    titre: "Cours de yoga",
    description: "Séance de yoga pour tous niveaux.",
    lieu: "Salle bien-être",
    slots: 15,
    prix: "3€",
    date: "2025-06-09 08:00 ",
    organisateur_id: 5,
    type: "Sport",
    image: "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
];



 async function chargerActivites() {
  ////const activitesjson = await fetch("http://localhost:3000/api/activities");
  ///const activites = JSON.parse(activitesjson);
  const tbody = document.getElementById("activite-list");
  tbody.innerHTML = "";

  const triCritere = document.getElementById("tri")?.value || "";
  
  const groupes = {};
  activites.forEach(act => {
    const key = `${act.titre}_${act.type}`;
    if (!groupes[key]) {
      groupes[key] = [];
    }
    groupes[key].push(act);
  });

  let groupesArray = Object.values(groupes);

  if (triCritere === "type") {
    groupesArray.sort((a, b) => a[0].type.localeCompare(b[0].type));
  } else if (triCritere === "date") {
    groupesArray.sort((a, b) => {
      const dateA = new Date(a[0].date.substring(0,10));
      const dateB = new Date(b[0].date.substring(0,10));
      return dateA - dateB;
    });
  } else if (triCritere === "prix") {
  groupesArray.sort((a, b) => {
    const prixA = a[0].prix.toLowerCase() === "gratuit" ? 0 : parseFloat(a[0].prix.replace(/[^\d.]/g, "")) || 0;
    const prixB = b[0].prix.toLowerCase() === "gratuit" ? 0 : parseFloat(b[0].prix.replace(/[^\d.]/g, "")) || 0;
    return prixA - prixB;
  });

}

  groupesArray.forEach(group => {
    const act = group[0];
    const couleur = typeCouleur[act.type] || "#000";
    const emoji = typeEmoji[act.type] || "❓";

    const row = document.createElement("tr");
    row.style.borderLeft = `6px solid ${couleur}`;
    row.innerHTML = `
      <td>${emoji} ${act.titre}</td>
      <td>${act.type || ''}</td>
      <td>${act.prix || ''}</td>
      <td>${act.slots || ''}</td>
      <td><span class="eye-icon" data-titre="${act.titre}" data-type="${act.type}">👁️</span></td>
    `;
    tbody.appendChild(row);
  });

  // Gérer le clic sur 👁️ pour afficher toutes les activités du groupe
  document.querySelectorAll(".eye-icon").forEach(icon => {
    icon.addEventListener("click", (e) => {
      const titre = e.target.getAttribute("data-titre");
      const type = e.target.getAttribute("data-type");
      const group = activites.filter(act => act.titre === titre && act.type === type);
      fetchAndShowActivities(group);
    });
  });
}


    function resetFilters() {
      document.querySelectorAll("select").forEach(select => select.selectedIndex = 0);
      chargerActivites();
    }

    window.onload = chargerActivites;

    async function fetchAndShowActivities(groupedActivities) {
    const fetchedActivities = await new Promise(resolve => {
    setTimeout(() => resolve(groupedActivities), 300);
    });
    showPopup(fetchedActivities);
  }


  async function showPopup(activities) {
  
  const activity = activities[0]; 
  
  const couleur = typeCouleur[activity.type] || '#000';
  const emoji = typeEmoji[activity.type] || '❓';

  document.getElementById('header').classList.add('blurred');
  document.getElementById('main').classList.add('blurred');
  document.getElementById('popup-overlay').style.display = 'flex';

  document.getElementById('rond').style.backgroundColor = couleur;
  document.getElementById('popup-title').textContent = `${emoji} ${activity.titre}`;
  document.getElementById('popup-image').style.backgroundImage = `url(${activity.image})`;

  const tbody = document.getElementById('popup-table-body');
  tbody.innerHTML = "";

  activities.forEach( async act  =>  {
    const user = await fetch('http://localhost:3000/api/users/'+act.organisateur_id);
    console.log("test 1");
    const user1= user.json();
    console.log(user1);
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${act.date.substring(0,10)}</td>
      <td>${act.date.substring(11,16)}</td>
      <td>${act.lieu}</td>
      <td>${user1.prenom} ${user.nom} </td>
      <td> <a class="link" href="#" onclick="showMoreInfo('${encodeURIComponent(act.description)}')">Voir plus</a></td>
      <td> <button id="btn" onclick="joined(this)">Rejoindre</button> </td>
      
    `;
    tbody.appendChild(tr);
  });
}

  function joined(boutton){
    boutton.textContent="Rejoins ! ";
    boutton.style.backgroundColor="#2eb137";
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
