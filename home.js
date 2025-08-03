document.addEventListener('DOMContentLoaded', () => {
    const user = siteConfig.userProfile;
    const clickableGame = siteConfig.gameData.find(game => game.isClickable);
    const decorativeGames = siteConfig.gameData.filter(game => !game.isClickable);

    // --- Populate Static Elements ---
    document.getElementById('sidebar-logo').src = siteConfig.pageImages.logoBlack;
    document.getElementById('robux-display').innerHTML = `
        <span class="material-icons">monetization_on</span> ${user.robux.toLocaleString()}
    `;

    // --- Build Welcome Banner ---
    const welcomeBanner = document.getElementById('welcome-banner');
    welcomeBanner.innerHTML = `
        <img src="${user.avatarImage}" alt="Your Avatar" class="welcome-avatar">
        <div class="welcome-text">
            <h1>Hello, ${user.username}!</h1>
            <p>Welcome back to your dashboard.</p>
        </div>
    `;

    // --- Helper Function to Create a Game Card ---
    const createGameCard = (game) => {
        const playerCountFormatted = game.playerCount ? game.playerCount.toLocaleString() : '...';
        const clickHandler = game.isClickable ? `location.href='game-details.html'` : '';
        const cardClass = game.isClickable ? 'game-card' : 'game-card decorative';

        return `
            <div class="${cardClass}" ${game.isClickable ? `onclick="${clickHandler}"` : ''}>
                <img src="${game.thumbnailImage}" alt="${game.title}" class="game-card-thumbnail">
                <div class="game-card-info">
                    <h3>${game.title}</h3>
                    <div class="player-count">
                        <span class="material-icons">person</span>
                        <span>${playerCountFormatted}</span>
                    </div>
                </div>
            </div>
        `;
    };

    // --- Build "Continue" Section ---
    if (clickableGame) {
        const continueSection = document.getElementById('continue-section');
        continueSection.innerHTML = `
            <div class="category-header">
                <h2>Continue</h2>
                <span class="view-all">View All ></span>
            </div>
            <div class="games-carousel">
                ${createGameCard(clickableGame)}
            </div>
        `;
    }
    
    // --- Build "Recommended For You" Section ---
    if (decorativeGames.length > 0) {
        const recommendedSection = document.getElementById('recommended-section');
        let recommendedHTML = decorativeGames.map(game => createGameCard(game)).join('');
        
        recommendedSection.innerHTML = `
            <div class="category-header">
                <h2>Recommended For You</h2>
                <span class="view-all">View All ></span>
            </div>
            <div class="games-carousel">
                ${recommendedHTML}
            </div>
        `;
    }
});