// Sample Data (you can load from your backend/API)
const games = [
  {
    title: "Minecraft",
    owned: true,
    image: "https://upload.wikimedia.org/wikipedia/en/5/51/Minecraft_cover.png"
  },
  {
    title: "Grand Theft Auto V",
    owned: true,
    image: "https://upload.wikimedia.org/wikipedia/en/a/a5/Grand_Theft_Auto_V.png"
  },
  {
    title: "Cyberpunk 2077",
    owned: false,
    image: "https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg"
  },
  {
    title: "Red Dead Redemption 2",
    owned: false,
    image: "https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg"
  },
  {
    title: "Counter-Strike 2",
    owned: true,
    image: "https://cdn.cloudflare.steamstatic.com/steam/apps/730/header.jpg"
  },
];

// Render Function
function renderGames() {
  const owned = games.filter(g => g.owned);
  const other = games.filter(g => !g.owned);

  // Owned Games
  document.getElementById('ownedGames').innerHTML = owned.map(game => `
    <div class="game-slot own">
      <img src="${game.image}" alt="${game.title}">
      <div class="game-title">${game.title}</div>
      <div class="game-status">Owned</div>
      <button class="game-action" onclick="playGame('${game.title}')">Play</button>
    </div>
  `).join('');

  // Other Games
  document.getElementById('otherGames').innerHTML = other.map(game => `
    <div class="game-slot">
      <img src="${game.image}" alt="${game.title}">
      <div class="game-title">${game.title}</div>
      <div class="game-status">Not Owned</div>
      <button class="game-action" onclick="buyGame('${game.title}')">Buy</button>
    </div>
  `).join('');
}

// Sample Play Function
function playGame(game) {
  alert("Launching " + game + "...");
}
// Sample Buy Function
function buyGame(game) {
  alert("Redirecting to buy " + game + "...");
}

// Initial Render
renderGames();
