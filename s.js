    // Game  state
    const gameState = {
        board: Array(9).fill(''),
        currentPlayer: 'X',
        gameActive: true,
        scores: {
            x: 0,
            o: 0,
            draw: 0
        }
    };  
    // Winning combinations
    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ]; 

    // DOM elements
    const cells = document.querySelectorAll('.cell');
    const statusText = document.querySelector('.status-text');
    const playerXIndicator = document.querySelector('.player-x');
    const playerOIndicator = document.querySelector('.player-o');
    const resetButton = document.querySelector('.reset-btn');
    const scoreXElement = document.querySelector('.score-x .score-value');
    const scoreOElement = document.querySelector('.score-o .score-value');
    const scoreDrawElement = document.querySelector('.score-draw .score-value');   

    // Initialize game
    function initGame() {
        cells.forEach(cell => {
            cell.textContent = '';
            cell.classList.remove('x', 'o', 'winning-cell');
            cell.addEventListener('click', handleCellClick);
        }); 
        updateStatus();
        updatePlayerIndicators();
    }   

    // Handle cell click
    function handleCellClick(event) {
        const cell = event.target;
        const index = parseInt(cell.getAttribute('data-index'));   

        // Check if cell is empty and game is active
        if (gameState.board[index] !== '' || !gameState.gameActive) {
            return;
        }   

        // Update board state
        gameState.board[index] = gameState.currentPlayer;
        cell.textContent = gameState.currentPlayer;
        cell.classList.add(gameState.currentPlayer.toLowerCase());  

        // Check for win or draw
        if (checkWin()) {
            handleWin();
            return;
        }   
        if (checkDraw()) {
            handleDraw();
            return;
        }   
        // Switch player
        gameState.currentPlayer = gameState.currentPlayer === 'X' ? 'O' : 'X';
        updateStatus();
        updatePlayerIndicators();
    }   

    // Check for win
    function checkWin() {
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (
                gameState.board[a] &&
                gameState.board[a] === gameState.board[b] &&
                gameState.board[a] === gameState.board[c]
            ) {
                // Highlight winning cells
                cells[a].classList.add('winning-cell');
                cells[b].classList.add('winning-cell');
                cells[c].classList.add('winning-cell');
                return true;
            }
        }
        return false;
    }   

    // Check for draw
    function checkDraw() {
        return !gameState.board.includes('');
    }   

    // Handle win
    function handleWin() {
        gameState.gameActive = false;
        statusText.textContent = `${gameState.currentPlayer} Wins! 🎉`; 
        // Update scores
        if (gameState.currentPlayer === 'X') {
            gameState.scores.x++;
            scoreXElement.textContent = gameState.scores.x;
        } else {
            gameState.scores.o++;
            scoreOElement.textContent = gameState.scores.o;
        }
    }   

    // Handle draw
    function handleDraw() {
        gameState.gameActive = false;
        statusText.textContent = "It's a Draw! 🤝"; 
        // Update draw score
        gameState.scores.draw++;
        scoreDrawElement.textContent = gameState.scores.draw;
    }   

    // Update game status
    function updateStatus() {
        statusText.textContent = `${gameState.currentPlayer}'s Turn!`;
    }   
    // Update player indicators
    function updatePlayerIndicators() {
        if (gameState.currentPlayer === 'X') {
            playerXIndicator.classList.add('active');
            playerOIndicator.classList.remove('active');
        } else {
            playerOIndicator.classList.add('active');
            playerXIndicator.classList.remove('active');
        }
    }   
    // Reset game (but keep scores)
    function resetGame() {
        gameState.board = Array(9).fill('');
        gameState.currentPlayer = 'X';
        gameState.gameActive = true;    
        initGame();
    }   
    // Reset everything (including scores)
    function resetAll() {
        gameState.board = Array(9).fill('');
        gameState.currentPlayer = 'X';
        gameState.gameActive = true;
        gameState.scores = {
            x: 0,
            o: 0,
            draw: 0
        };  
        // Reset score displays
        scoreXElement.textContent = '0';
        scoreOElement.textContent = '0';
        scoreDrawElement.textContent = '0'; 
        initGame();
    }   
    // Event listeners
    resetButton.addEventListener('click', resetGame); 
    // Add double-click to reset all scores
    resetButton.addEventListener('dblclick', resetAll); 
    // Initialize the game
    initGame(); 
    // Add a cool alert on load
    setTimeout(() => {
        if (confirm("Welcome to Cool Tic Tac Toe! 🎮\n\nPlayer X goes first (Blue). Player O is Orange.\n\nDouble-click NEW GAME to reset scores.\n\nReady to play?")) {
            console.log("Game started!");
        }
    }, 500);