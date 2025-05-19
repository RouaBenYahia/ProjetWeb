const messageData = {
      "Athlétisme": [
        { sender: 'user', initials: 'MN', text: "Salut ! Est-ce que vous avez des recommandations de transports pour aller au lieu de rdv ?" },
        { sender: 'other', initials: 'PP', text: "Salut, oui bien sûr je prends le C6 jusqu’à la fin de la ligne." },
        { sender: 'other', initials: 'PK', text: "Bonsoir ! Sinon je peux te proposer de venir te chercher, on habite juste à côté." },
        { sender: 'user', initials: 'MN', text: "Merci Perrine, on peut faire comme ça en effet ^^" }
      ],
      "Soirée au bar": [
        { sender: 'other', initials: 'AB', text: "On se retrouve à 20h comme prévu ?" },
        { sender: 'user', initials: 'MN', text: "Oui parfait ! Tu veux que je réserve une table ?" }
      ],
      "Randonnée": [
        { sender: 'user', initials: 'MN', text: "Pensez à prendre vos chaussures de marche !" },
        { sender: 'other', initials: 'CD', text: "C’est noté, merci pour l’info." }
      ],
      "Pic-nic": [
        { sender: 'other', initials: 'EF', text: "Qui s’occupe du dessert ?" },
        { sender: 'user', initials: 'MN', text: "Je peux ramener un gâteau !" }
      ],
      "Badminton": [
        { sender: 'user', initials: 'MN', text: "Pensez à venir 10 min avant le match." },
        { sender: 'other', initials: 'GH', text: "Ok ça marche. Hâte de jouer !" }
      ]
    };

    function changeActivity(activity) {
      document.getElementById('chat-title').textContent = activity;

      const messagesContainer = document.getElementById('messages');
      messagesContainer.innerHTML = '';

      const messages = messageData[activity] || [];
      messages.forEach(msg => {
        const row = document.createElement('div');
        row.className = `message-row ${msg.sender}`;

        const avatar = document.createElement('div');
        avatar.className = 'avatar';
        avatar.textContent = msg.initials;

        const bubble = document.createElement('div');
        bubble.className = 'message-bubble';
        bubble.textContent = msg.text;

        row.appendChild(avatar);
        row.appendChild(bubble);
        messagesContainer.appendChild(row);
      });
    }

    function sendMessage() {
      const input = document.getElementById('message-input');
      const text = input.value.trim();
      if (text === '') return;

      const row = document.createElement('div');
      row.className = 'message-row user';

      const avatar = document.createElement('div');
      avatar.className = 'avatar';
      avatar.textContent = 'MN';

      const bubble = document.createElement('div');
      bubble.className = 'message-bubble';
      bubble.textContent = text;

      row.appendChild(avatar);
      row.appendChild(bubble);
      document.getElementById('messages').appendChild(row);

      input.value = '';
      input.focus();

      scrollToBottom();
    }

    function reset(){
        var select= document.getElementById('filtre');
        select.value="";
    }

    function scrollToBottom() {
        const messagesDiv = document.getElementById("messages");
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }
    // Get the input field
    var input = document.getElementById("message-input");
    input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        event.preventDefault();
        document.getElementById("envoyer").click();
    }
    });
    // Init
    window.onload = () => changeActivity('Athlétisme');