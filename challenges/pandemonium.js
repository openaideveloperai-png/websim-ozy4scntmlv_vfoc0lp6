export class PandemoniumMinigameChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            panicLevel: 0,
            targetPanicLevel: 100,
            multiplier: 1,
            isActive: true
        };

        container.innerHTML = `
            <div class="challenge-question">PANDEMONIUM MINIGAME</div>
            <div class="pandemonium-game">
                <div class="panic-crowd">
                    <div id="crowd-icon">👥</div>
                    <div class="panic-stats">
                        <div>Panic Level: <span id="panic-level">0</span>/100</div>
                        <div>Multiplier: x<span id="panic-multiplier">1</span></div>
                    </div>
                </div>
                <button id="panic-btn" class="panic-btn">PANIC!!!</button>
                <div class="panic-warning">
                    <p>Keep panicking to survive!</p>
                    <p>Don't let the crowd calm down!</p>
                </div>
            </div>
        `;

        this.setupPanicGame(challengeData);
        return challengeData;
    }

    setupPanicGame(challengeData) {
        const panicBtn = document.getElementById('panic-btn');
        const panicLevelSpan = document.getElementById('panic-level');
        const multiplierSpan = document.getElementById('panic-multiplier');
        const crowdIcon = document.getElementById('crowd-icon');

        // Play chaotic crowd sound
        const audio = new Audio('pandemonium_minigame.mp3');
        audio.loop = true;
        audio.volume = 0.7;
        audio.play().catch(() => {});

        // Panic button click handler
        panicBtn.addEventListener('click', () => {
            if (!challengeData.isActive) return;

            // Increase panic level
            challengeData.panicLevel += challengeData.multiplier;
            
            // Increase multiplier as panic builds
            if (challengeData.panicLevel % 10 === 0 && challengeData.multiplier < 5) {
                challengeData.multiplier += 0.5;
            }

            // Update display
            panicLevelSpan.textContent = Math.floor(challengeData.panicLevel);
            multiplierSpan.textContent = challengeData.multiplier.toFixed(1);

            // Visual feedback
            crowdIcon.style.transform = `scale(${1 + (challengeData.panicLevel / 100) * 0.5})`;
            panicBtn.style.transform = 'scale(0.9)';
            setTimeout(() => {
                panicBtn.style.transform = 'scale(1)';
            }, 100);

            // Check if completed
            if (challengeData.panicLevel >= challengeData.targetPanicLevel) {
                challengeData.isActive = false;
                audio.pause();
                panicBtn.textContent = 'SUCCESS!';
                panicBtn.style.background = '#4CAF50';
                
                setTimeout(() => {
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                }, 500);
            }
        });

        // Decay panic over time
        const decayInterval = setInterval(() => {
            if (!challengeData.isActive) {
                clearInterval(decayInterval);
                return;
            }

            if (challengeData.panicLevel > 0) {
                challengeData.panicLevel = Math.max(0, challengeData.panicLevel - 1);
                panicLevelSpan.textContent = Math.floor(challengeData.panicLevel);
                
                // Reset multiplier if panic gets too low
                if (challengeData.panicLevel < 20 && challengeData.multiplier > 1) {
                    challengeData.multiplier = Math.max(1, challengeData.multiplier - 0.5);
                    multiplierSpan.textContent = challengeData.multiplier.toFixed(1);
                }

                // Visual feedback for decay
                crowdIcon.style.transform = `scale(${1 + (challengeData.panicLevel / 100) * 0.5})`;
            }
        }, 200);
    }

    verify(challengeData) {
        return challengeData.panicLevel >= challengeData.targetPanicLevel;
    }
}