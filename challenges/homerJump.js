export class HomerJumpChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            isJumping: false,
            gameOver: false,
            score: 0,
            targetScore: 999
        };

        container.innerHTML = `
            <div class="challenge-question">Jump Homer over the mango!</div>
            <div class="homer-jump-game">
                <div class="game-area">
                    <img src="static-assets-upload14904155275238779610.webp" class="purple-homer" id="purple-homer" alt="Purple Homer">
                    <img src="019c3ec0-bfe1-7031-bfa8-2771f47fb9e1.png" class="mango" id="mango" alt="Mango">
                    <div class="ground"></div>
                </div>
                <button id="jump-btn" class="jump-btn">JUMP!</button>
                <div class="jump-stats">
                    <div>Score: <span id="jump-score">0</span> / 999</div>
                </div>
            </div>
        `;

        this.setupJumpGame(challengeData);
        return challengeData;
    }

    setupJumpGame(challengeData) {
        const homer = document.getElementById('purple-homer');
        const mango = document.getElementById('mango');
        const jumpBtn = document.getElementById('jump-btn');
        const scoreSpan = document.getElementById('jump-score');

        // Animate mango moving from right to left
        this.animateMango(mango, challengeData);

        jumpBtn.addEventListener('click', () => {
            if (challengeData.isJumping || challengeData.gameOver) return;
            
            challengeData.isJumping = true;
            jumpBtn.disabled = true;
            
            // Jump animation
            homer.style.transition = 'bottom 0.4s ease-out';
            homer.style.bottom = '120px';
            
            setTimeout(() => {
                // Fall back down
                homer.style.transition = 'bottom 0.3s ease-in';
                homer.style.bottom = '20px';
                
                setTimeout(() => {
                    challengeData.isJumping = false;
                    jumpBtn.disabled = false;
                }, 300);
            }, 400);
        });

        // Check collision
        const collisionCheck = setInterval(() => {
            if (challengeData.gameOver) {
                clearInterval(collisionCheck);
                return;
            }

            const homerRect = homer.getBoundingClientRect();
            const mangoRect = mango.getBoundingClientRect();

            // Check if mango passed Homer without collision
            if (mangoRect.right < homerRect.left && !challengeData.isJumping && !challengeData.gameOver) {
                challengeData.gameOver = true;
                challengeData.score = 1;
                scoreSpan.textContent = challengeData.score;
                
                setTimeout(() => {
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                }, 500);
            }
        }, 50);
    }

    animateMango(mango, challengeData) {
        let position = 400;
        const speed = 3;

        const move = () => {
            if (challengeData.gameOver) return;
            
            position -= speed;
            mango.style.left = position + 'px';

            if (position < -100) {
                position = 400;
            }

            requestAnimationFrame(move);
        };

        move();
    }

    verify(challengeData) {
        return challengeData.score >= challengeData.targetScore;
    }
}