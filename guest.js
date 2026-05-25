function selectPlayers(value) {
    if (value) {
        localStorage.setItem('numPlayers', value);
        window.location.href = 'players.html';
    }
}
