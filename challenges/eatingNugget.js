export class EatingNuggetChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            bites: 0,
            maxBites: 5,
            nuggetSize: 80,
            biteSize: 40,
            isEating: false
        };

        container.innerHTML = `
            <div class="challenge-question">Eat the chicken nugget!</div>
            <div class="eating-challenge">
                <div class="nugget-container">
                    <div id="nugget" class="nugget">🍗</div>
                    <div id="bite" class="bite hidden">👄</div>
                </div>
                <div class="eating-stats">
                    <div>Bites: <span id="bite-count">0</span>/5</div>
                    <div>Nugget size: <span id="nugget-size">80</span>px</div>
                </div>
                <button id="eat-btn" class="eat-btn">Take a Bite</button>
            </div>
        `;

        this.setupEating(challengeData);
        return challengeData;
    }

    setupEating(challengeData) {
        const nugget = document.getElementById('nugget');
        const bite = document.getElementById('bite');
        const eatBtn = document.getElementById('eat-btn');
        const biteCount = document.getElementById('bite-count');
        const nuggetSizeSpan = document.getElementById('nugget-size');

        eatBtn.addEventListener('click', () => {
            if (challengeData.isEating || challengeData.bites >= challengeData.maxBites) return;
            
            challengeData.isEating = true;
            eatBtn.disabled = true;
            
            // Show bite animation
            bite.classList.remove('hidden');
            nugget.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                challengeData.bites++;
                biteCount.textContent = challengeData.bites;
                
                // Nugget gets bigger but bite stays same size
                challengeData.nuggetSize += 30;
                challengeData.biteSize = 40; // Bite size stays constant
                
                nugget.style.fontSize = challengeData.nuggetSize + 'px';
                nuggetSizeSpan.textContent = challengeData.nuggetSize;
                
                // Hide bite
                bite.classList.add('hidden');
                nugget.style.transform = 'scale(1)';
                
                // Check if impossible to continue
                if (challengeData.nuggetSize > 200) {
                    nugget.style.fontSize = '200px';
                    eatBtn.textContent = 'Impossible!';
                    eatBtn.style.background = '#ff6b6b';
                    
                    // Auto-fail after showing impossibility
                    setTimeout(() => {
                        const verifyBtn = document.getElementById('verify-btn');
                        if (verifyBtn) verifyBtn.click();
                    }, 1500);
                } else if (challengeData.bites >= challengeData.maxBites) {
                    // Should never reach here due to size constraint
                    eatBtn.textContent = 'Done!';
                    setTimeout(() => {
                        const verifyBtn = document.getElementById('verify-btn');
                        if (verifyBtn) verifyBtn.click();
                    }, 500);
                } else {
                    challengeData.isEating = false;
                    eatBtn.disabled = false;
                }
            }, 800);
        });
    }

    verify(challengeData) {
        // Impossible to complete - nugget becomes too big
        return false;
    }
}