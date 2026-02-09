export class StickmanBattleChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            playerHealth: 100,
            enemyHealth: 100,
            playerX: 50,
            enemyX: 250,
            groundY: 150,
            playerY: 150,
            enemyY: 150,
            isJumping: false,
            canAttack: true,
            gameOver: false
        };

        container.innerHTML = `
            <div class="challenge-question">Defeat the stickman in battle!</div>
            <div class="stickman-battle">
                <div class="battle-arena">
                    <div class="health-bars">
                        <div class="health-bar">
                            <div class="health-fill player-health" id="player-health" style="width: 100%"></div>
                        </div>
                        <div class="health-bar">
                            <div class="health-fill enemy-health" id="enemy-health" style="width: 100%"></div>
                        </div>
                    </div>
                    <div class="battleground">
                        <div class="stickman player-stickman" id="player-stickman">🚶</div>
                        <div class="stickman enemy-stickman" id="enemy-stickman">🚶</div>
                    </div>
                </div>
                <div class="battle-controls">
                    <button id="attack-btn" class="battle-btn">ATTACK</button>
                    <button id="jump-btn" class="battle-btn">JUMP</button>
                </div>
            </div>
        `;

        this.setupBattleControls(challengeData);
        this.startEnemyAI(challengeData);
        return challengeData;
    }

    setupBattleControls(challengeData) {
        const attackBtn = document.getElementById('attack-btn');
        const jumpBtn = document.getElementById('jump-btn');
        const player = document.getElementById('player-stickman');
        const enemy = document.getElementById('enemy-stickman');

        attackBtn.addEventListener('click', () => {
            if (!challengeData.canAttack || challengeData.gameOver) return;
            
            challengeData.canAttack = false;
            attackBtn.disabled = true;
            
            // Attack animation
            player.style.transform = 'translateX(20px)';
            setTimeout(() => {
                player.style.transform = 'translateX(0)';
                
                // Check if enemy is in range
                if (Math.abs(challengeData.playerX - challengeData.enemyX) < 80) {
                    challengeData.enemyHealth -= 20;
                    this.updateHealthBars(challengeData);
                    
                    // Enemy hit animation
                    enemy.style.transform = 'scale(0.8)';
                    setTimeout(() => enemy.style.transform = 'scale(1)', 200);
                }
                
                setTimeout(() => {
                    challengeData.canAttack = true;
                    attackBtn.disabled = false;
                }, 500);
            }, 200);
        });

        jumpBtn.addEventListener('click', () => {
            if (challengeData.isJumping || challengeData.gameOver) return;
            
            challengeData.isJumping = true;
            jumpBtn.disabled = true;
            
            player.style.transition = 'bottom 0.3s ease-out';
            player.style.bottom = '120px';
            
            setTimeout(() => {
                player.style.transition = 'bottom 0.3s ease-in';
                player.style.bottom = '50px';
                
                setTimeout(() => {
                    challengeData.isJumping = false;
                    jumpBtn.disabled = false;
                }, 300);
            }, 300);
        });

        // Keyboard controls
        document.addEventListener('keydown', (e) => {
            if (challengeData.gameOver) return;
            
            if (e.key === ' ' || e.key === 'Space') {
                e.preventDefault();
                attackBtn.click();
            } else if (e.key === 'ArrowUp' || e.key === 'w') {
                e.preventDefault();
                jumpBtn.click();
            }
        });
    }

    startEnemyAI(challengeData) {
        const enemy = document.getElementById('enemy-stickman');
        
        const enemyAction = () => {
            if (challengeData.gameOver) return;
            
            // Random enemy action
            const action = Math.random();
            
            if (action < 0.3 && Math.abs(challengeData.playerX - challengeData.enemyX) < 100) {
                // Enemy attack
                enemy.style.transform = 'translateX(-20px)';
                setTimeout(() => {
                    enemy.style.transform = 'translateX(0)';
                    
                    if (Math.abs(challengeData.playerX - challengeData.enemyX) < 80) {
                        challengeData.playerHealth -= 15;
                        this.updateHealthBars(challengeData);
                    }
                }, 200);
            } else if (action < 0.6) {
                // Enemy jump
                enemy.style.transition = 'bottom 0.3s ease-out';
                enemy.style.bottom = '120px';
                
                setTimeout(() => {
                    enemy.style.transition = 'bottom 0.3s ease-in';
                    enemy.style.bottom = '50px';
                }, 300);
            }
            
            setTimeout(enemyAction, 1000 + Math.random() * 2000);
        };
        
        setTimeout(enemyAction, 1500);
    }

    updateHealthBars(challengeData) {
        const playerHealthBar = document.getElementById('player-health');
        const enemyHealthBar = document.getElementById('enemy-health');
        
        playerHealthBar.style.width = challengeData.playerHealth + '%';
        enemyHealthBar.style.width = challengeData.enemyHealth + '%';
        
        if (challengeData.playerHealth <= 0) {
            challengeData.gameOver = true;
            this.endBattle(false);
        } else if (challengeData.enemyHealth <= 0) {
            challengeData.gameOver = true;
            this.endBattle(true);
        }
    }

    endBattle(victory) {
        const attackBtn = document.getElementById('attack-btn');
        const jumpBtn = document.getElementById('jump-btn');
        
        attackBtn.disabled = true;
        jumpBtn.disabled = true;
        
        if (victory) {
            attackBtn.textContent = 'VICTORY!';
            attackBtn.style.background = '#4CAF50';
            setTimeout(() => {
                const verifyBtn = document.getElementById('verify-btn');
                if (verifyBtn) verifyBtn.click();
            }, 1000);
        } else {
            attackBtn.textContent = 'DEFEAT!';
            attackBtn.style.background = '#f44336';
            setTimeout(() => {
                const verifyBtn = document.getElementById('verify-btn');
                if (verifyBtn) verifyBtn.click();
            }, 1000);
        }
    }

    verify(challengeData) {
        return challengeData.enemyHealth <= 0;
    }
}