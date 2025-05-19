const activites = [
      { couleur :"red", nom: "Athlétisme", type: "Activité de la Forme", emoji: "🏃" },
      { couleur :"green",nom: "Badminton", type: "Sport de Raquettes", emoji: "🏸" },
      { couleur :"blue",nom: "Pic-nic", type: "Loisirs extérieurs", emoji: "🧺" },
      { couleur :"yellow",nom: "Sortie au bar", type: "Loisirs extérieurs", emoji: "🍹" },
    ];

    function chargerActivites() {
      const tbody = document.getElementById("activite-list");
      tbody.innerHTML = "";
      activites.forEach(act => {
        const row = document.createElement("tr");
        row.style.borderLeft = `6px solid ${act.couleur}`;
        row.innerHTML = `
          <td>${act.emoji} ${act.nom}</td>
          <td>${act.type}</td>
          <td><span class="eye-icon">👁️</span></td>
        `;
        tbody.appendChild(row);
      });
    }

    function resetFilters() {
      document.querySelectorAll("select").forEach(select => select.selectedIndex = 0);
    }

    window.onload = chargerActivites;