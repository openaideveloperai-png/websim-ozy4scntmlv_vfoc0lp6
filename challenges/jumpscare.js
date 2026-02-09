export class JumpscareChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            clicked: false
        };

        container.innerHTML = `
            <div class="challenge-question">Having trouble?</div>
            <div class="jumpscare-challenge" style="text-align: center; padding: 20px;">
                <button id="help-btn" class="help-btn" style="
                    background: linear-gradient(45deg, #ff6b6b, #ee5a24);
                    color: white;
                    border: none;
                    padding: 15px 30px;
                    font-size: 18px;
                    font-weight: 600;
                    border-radius: 10px;
                    cursor: pointer;
                    transition: all 0.3s ease;
                ">
                    I can take you out of this problem
                </button>
            </div>
        `;

        this.setupJumpscare(challengeData);
        return challengeData;
    }

    setupJumpscare(challengeData) {
        const helpBtn = document.getElementById('help-btn');

        helpBtn.addEventListener('click', () => {
            if (challengeData.clicked) return;
            
            challengeData.clicked = true;
            
            // Play vine boom sound
            const audio = new Audio('vineboom.mp3');
            audio.volume = 1.0;
            audio.play().catch(() => {});
            
            // Create jumpscare overlay
            const jumpscare = document.createElement('div');
            jumpscare.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: black;
                z-index: 9999;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: flash 0.3s ease-in-out;
            `;
            
            // Add flash animation
            const style = document.createElement('style');
            style.textContent = `
                @keyframes flash {
                    0% { opacity: 0; }
                    50% { opacity: 1; }
                    100% { opacity: 0; }
                }
            `;
            document.head.appendChild(style);
            
            // Add the jumpscare image
            const img = document.createElement('img');
            img.src = '019c409e-1e25-7409-b559-836419aa2601.png';
            img.style.cssText = `
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
                animation: shake 0.5s ease-in-out;
            `;
            
            // Add shake animation
            const shakeStyle = document.createElement('style');
            shakeStyle.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    10%, 30%, 50%, 70%, 90% { transform: translateX(-10px); }
                    20%, 40%, 60%, 80% { transform: translateX(10px); }
                }
            `;
            document.head.appendChild(shakeStyle);
            
            jumpscare.appendChild(img);
            document.body.appendChild(jumpscare);
            
            // Remove jumpscare after animation
            setTimeout(() => {
                jumpscare.remove();
                style.remove();
                shakeStyle.remove();
                
                // Auto-complete the captcha
                setTimeout(() => {
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                }, 500);
            }, 1500);
        });
    }

    verify(challengeData) {
        return challengeData.clicked;
    }
}