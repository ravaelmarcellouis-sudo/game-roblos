document.addEventListener('DOMContentLoaded', () => {
    // Find the main clickable game from our config file
    const mainGame = siteConfig.gameData.find(game => game.isClickable);

    if (!mainGame) {
        console.error("Main game not found in config.js");
        return;
    }

    // --- Populate Header & Banner ---
    document.getElementById('banner-img').src = mainGame.heroImage;
    document.getElementById('game-icon').src = mainGame.iconImage;
    document.getElementById('game-title').textContent = mainGame.title;
    document.getElementById('game-creator').textContent = mainGame.creator;

    // --- Populate About Panel ---
    document.getElementById('game-description').textContent = mainGame.description;

    // --- Populate Stats Panel ---
    document.getElementById('stat-active').textContent = mainGame.activePlayers.toLocaleString();
    document.getElementById('stat-favorites').textContent = mainGame.favorites;
    document.getElementById('stat-visits').textContent = mainGame.visits;
    document.getElementById('stat-created').textContent = mainGame.createdDate;
    document.getElementById('stat-genre').textContent = mainGame.genre;
});