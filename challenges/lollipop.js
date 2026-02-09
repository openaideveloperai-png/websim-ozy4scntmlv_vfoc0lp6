export class LollipopChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            bites: 0,
            maxBites: 10,
            lollipopSize: 80,
            biteSize: 40,
            isEating: false
        };

        container.innerHTML = `
            <div class="challenge-question">Eat the lollipop in 10 bites!</div>
            <div class="eating-challenge">
                <div class="nugget-container">
                    <div id="lollipop" class="nugget">🍭</div>
                    <div id="bite" class="bite hidden">👄</div>
                </div>
                <div class="eating-stats">
                    <div>Bites: <span id="bite-count">0</span>/10</div>
                    <div>Lollipop size: <span id="lollipop-size">80</span>px</div>
                </div>
                <button id="eat-btn" class="eat-btn">Take a Bite</button>
            </div>
        `;

        this.setupEating(challengeData);
        return challengeData;
    }

    setupEating(challengeData) {
        const lollipop = document.getElementById('lollipop');
        const bite = document.getElementById('bite');
        const eatBtn = document.getElementById('eat-btn');
        const biteCount = document.getElementById('bite-count');
        const lollipopSizeSpan = document.getElementById('lollipop-size');

        eatBtn.addEventListener('click', () => {
            if (challengeData.isEating || challengeData.bites >= challengeData.maxBites) return;
            
            challengeData.isEating = true;
            eatBtn.disabled = true;
            
            // Play eating sound
            const audio = new Audio('lollipop_eating.mp3');
            audio.play().catch(() => {});
            
            // Show bite animation
            bite.classList.remove('hidden');
            lollipop.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                challengeData.bites++;
                biteCount.textContent = challengeData.bites;
                
                // Make lollipop smaller as it's eaten
                challengeData.lollipopSize -= 8;
                challengeData.biteSize = 40; // Bite size stays constant
                
                lollipop.style.fontSize = challengeData.lollipopSize + 'px';
                lollipopSizeSpan.textContent = challengeData.lollipopSize;
                
                // Hide bite
                bite.classList.add('hidden');
                lollipop.style.transform = 'scale(1)';
                
                // Check if finished
                if (challengeData.bites >= challengeData.maxBites) {
                    // Finished eating
                    eatBtn.textContent = 'Done!';
                    eatBtn.style.background = '#4CAF50';
                    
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
        return challengeData.bites >= challengeData.maxBites;
    }
}