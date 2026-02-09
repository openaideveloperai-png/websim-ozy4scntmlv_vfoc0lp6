export class PingPongChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        container.innerHTML = `
            <div class="challenge-question">Ping Pong Challenge</div>
            <div class="ping-pong-challenge">
                <p>Score 100 points to prove you're not a robot!</p>
                <button id="start-ping-pong-btn" class="accept-demon-btn">Start Ping Pong</button>
            </div>
        `;

        document.getElementById('start-ping-pong-btn').addEventListener('click', () => {
            this.showPingPongModal();
        });

        return { completed: false };
    }

    showPingPongModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Ping Pong Challenge</h3>
                <p>Score 100 points to prove you're not a robot!</p>
                <div class="ping-pong-game">
                    <canvas id="pong-canvas" width="400" height="300"></canvas>
                    <div class="pong-stats">
                        <div>Score: <span id="pong-score">0</span> / 100</div>
                        <div>Lives: <span id="pong-lives">3</span></div>
                    </div>
                    <div class="pong-controls">
                        <button id="start-pong-btn" class="start-pong-btn">Start Game</button>
                        <button id="pong-instructions-btn" class="pong-instructions-btn">How to Play</button>
                    </div>
                    <div id="pong-instructions" class="pong-instructions hidden">
                        <p>Use Arrow Keys or Touch (mobile) to move your paddle</p>
                        <p>Don't let the ball pass your paddle!</p>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        const startBtn = modal.querySelector('#start-pong-btn');
        const instructionsBtn = modal.querySelector('#pong-instructions-btn');
        const instructionsDiv = modal.querySelector('#pong-instructions');

        instructionsBtn.addEventListener('click', () => {
            instructionsDiv.classList.toggle('hidden');
        });

        startBtn.addEventListener('click', () => {
            this.startPongGame(modal);
        });
    }

    startPongGame(modal) {
        const canvas = modal.querySelector('#pong-canvas');
        const ctx = canvas.getContext('2d');
        const scoreSpan = modal.querySelector('#pong-score');
        const livesSpan = modal.querySelector('#pong-lives');

        // Game state
        const game = {
            score: 0,
            lives: 3,
            paddle: {
                x: canvas.width / 2 - 40,
                y: canvas.height - 20,
                width: 80,
                height: 10,
                speed: 8
            },
            ball: {
                x: canvas.width / 2,
                y: canvas.height / 2,
                dx: 4,
                dy: -4,
                radius: 8
            },
            keys: {},
            touch: null
        };

        // Input handling
        document.addEventListener('keydown', (e) => {
            game.keys[e.key] = true;
        });

        document.addEventListener('keyup', (e) => {
            game.keys[e.key] = false;
        });

        // Touch controls for mobile
        canvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            game.touch = {
                x: touch.clientX - rect.left
            };
        });

        canvas.addEventListener('touchmove', (e) => {
            e.preventDefault();
            if (game.touch) {
                const touch = e.touches[0];
                const rect = canvas.getBoundingClientRect();
                game.touch.x = touch.clientX - rect.left;
            }
        });

        canvas.addEventListener('touchend', () => {
            game.touch = null;
        });

        const update = () => {
            // Move paddle
            if (game.keys['ArrowLeft'] && game.paddle.x > 0) {
                game.paddle.x -= game.paddle.speed;
            }
            if (game.keys['ArrowRight'] && game.paddle.x < canvas.width - game.paddle.width) {
                game.paddle.x += game.paddle.speed;
            }

            // Touch paddle movement
            if (game.touch) {
                const targetX = game.touch.x - game.paddle.width / 2;
                game.paddle.x = Math.max(0, Math.min(canvas.width - game.paddle.width, targetX));
            }

            // Move ball
            game.ball.x += game.ball.dx;
            game.ball.y += game.ball.dy;

            // Ball collision with walls
            if (game.ball.x + game.ball.radius > canvas.width || game.ball.x - game.ball.radius < 0) {
                game.ball.dx = -game.ball.dx;
            }

            // Ball collision with paddle
            if (game.ball.y + game.ball.radius > game.paddle.y &&
                game.ball.x > game.paddle.x &&
                game.ball.x < game.paddle.x + game.paddle.width &&
                game.ball.dy > 0) {
                
                game.ball.dy = -game.ball.dy;
                game.score++;
                scoreSpan.textContent = game.score;

                // Increase ball speed slightly
                game.ball.dx *= 1.05;
                game.ball.dy *= 1.05;

                if (game.score >= 100) {
                    modal.remove();
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                    return;
                }
            }

            // Ball out of bounds
            if (game.ball.y - game.ball.radius > canvas.height) {
                game.lives--;
                livesSpan.textContent = game.lives;

                if (game.lives <= 0) {
                    modal.remove();
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                    return;
                }

                // Reset ball
                game.ball.x = canvas.width / 2;
                game.ball.y = canvas.height / 2;
                game.ball.dx = (Math.random() > 0.5 ? 1 : -1) * 4;
                game.ball.dy = -4;
            }

            // Ball collision with top
            if (game.ball.y - game.ball.radius < 0) {
                game.ball.dy = -game.ball.dy;
            }
        };

        const draw = () => {
            // Clear canvas
            ctx.fillStyle = '#000';
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw paddle
            ctx.fillStyle = '#fff';
            ctx.fillRect(game.paddle.x, game.paddle.y, game.paddle.width, game.paddle.height);

            // Draw ball
            ctx.beginPath();
            ctx.arc(game.ball.x, game.ball.y, game.ball.radius, 0, Math.PI * 2);
            ctx.fillStyle = '#fff';
            ctx.fill();

            // Draw center line
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = '#666';
            ctx.beginPath();
            ctx.moveTo(0, canvas.height / 2);
            ctx.lineTo(canvas.width, canvas.height / 2);
            ctx.stroke();
            ctx.setLineDash([]);
        };

        const gameLoop = () => {
            update();
            draw();
            requestAnimationFrame(gameLoop);
        };

        gameLoop();
    }

    verify() {
        // Ping Pong challenge has its own completion flow
        return null;
    }
}