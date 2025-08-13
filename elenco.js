document.addEventListener('DOMContentLoaded', () => {
    const squadSectionsContainer = document.getElementById('squad-sections');

    // Array de jogadores agrupados por posição
    const squad = {
        'Goleiros': [
            { number: 49, name: 'Dyogo Alves', image: 'goleiro.webp' },
            { number: 25, name: 'Matheus Cunha', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Matheus+Cunha' },
            { number: 1, name: 'Rossi', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Rossi' },
            { number: 99, name: 'Santos', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Santos' }
        ],
        'Zagueiros': [
            { number: 4, name: 'Léo Pereira', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Leo+Pereira' },
            { number: 33, name: 'Cleiton', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Cleiton' },
            { number: 3, name: 'Léo Ortiz', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Leo+Ortiz' },
            { number: 13, name: 'Danilo', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Danilo' },
            { number: 15, name: 'Fabrício Bruno', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Fabricio+Bruno' }
        ],
        'Laterais': [
            { number: 6, name: 'Ayrton Lucas', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Ayrton+Lucas' },
            { number: 2, name: 'Matheuzinho', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Matheuzinho' },
            { number: 22, name: 'Wesley', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Wesley' }
        ],
        'Meio-campistas': [
            { number: 8, name: 'Thiago Maia', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Thiago+Maia' },
            { number: 7, name: 'Éverton Ribeiro', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Everton+Ribeiro' },
            { number: 5, name: 'Pulgar', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Pulgar' },
            { number: 14, name: 'De Arrascaeta', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Arrascaeta' }
        ],
        'Atacantes': [
            { number: 10, name: 'Gabigol', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Gabigol' },
            { number: 21, name: 'Pedro', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Pedro' },
            { number: 11, name: 'Bruno Henrique', image: 'https://via.placeholder.com/200x250/f12521/ffffff?text=Bruno+Henrique' }
        ]
    };

    function createPlayerCard(player) {
        const card = document.createElement('div');
        card.classList.add('player-card');

        card.innerHTML = `
            <img src="${player.image}" alt="Foto de ${player.name}" class="player-image">
            <div class="player-info">
                <p class="player-name">${player.name}</p>
                <p class="player-number">${player.number}</p>
            </div>
        `;
        return card;
    }

    function createSquadSection(title, players) {
        const section = document.createElement('div');
        section.classList.add('squad-section');

        const sectionTitle = document.createElement('h2');
        sectionTitle.classList.add('section-title');
        sectionTitle.textContent = title.toUpperCase();
        section.appendChild(sectionTitle);

        const playerList = document.createElement('div');
        playerList.classList.add('player-list');
        
        players.forEach(player => {
            playerList.appendChild(createPlayerCard(player));
        });
        
        section.appendChild(playerList);
        return section;
    }

    // Itera sobre o objeto de jogadores e cria as seções
    for (const position in squad) {
        const section = createSquadSection(position, squad[position]);
        squadSectionsContainer.appendChild(section);
    }
});