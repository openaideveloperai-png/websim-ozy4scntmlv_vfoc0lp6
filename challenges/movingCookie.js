export class MovingCookieChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            clicked: false,
            cookieX: 200,
            cookieY: 150,
            velocityX: 500,
            velocityY: 500,
            cookieSize: 20,
            animationId: null
        };

        container.innerHTML = `
            <div class="challenge-question">Click the moving cookie!</div>
            <div class="moving-cookie-container">
                <div id="moving-cookie" class="moving-cookie">🍪</div>
                <div class="cookie-stats">
                    <div>Status: <span id="cookie-status">Not clicked</span></div>
                </div>
            </div>
        `;

        this.setupMovingCookie(challengeData);
        return challengeData;
    }

    setupMovingCookie(challengeData) {
        const cookie = document.getElementById('moving-cookie');
        const container = document.querySelector('.moving-cookie-container');
        const statusSpan = document.getElementById('cookie-status');
        
        // Set cookie size
        cookie.style.width = challengeData.cookieSize + 'px';
        cookie.style.height = challengeData.cookieSize + 'px';
        cookie.style.fontSize = (challengeData.cookieSize - 4) + 'px';
        
        // Get container dimensions
        const containerRect = container.getBoundingClientRect();
        const maxX = 350;
        const maxY = 250;
        
        let lastTime = performance.now();
        
        const animate = (currentTime) => {
            const deltaTime = (currentTime - lastTime) / 1000;
            lastTime = currentTime;
            
            // Update position
            challengeData.cookieX += challengeData.velocityX * deltaTime;
            challengeData.cookieY += challengeData.velocityY * deltaTime;
            
            // Bounce off walls
            if (challengeData.cookieX <= 0 || challengeData.cookieX >= maxX - challengeData.cookieSize) {
                challengeData.velocityX = -challengeData.velocityX;
                challengeData.cookieX = Math.max(0, Math.min(maxX - challengeData.cookieSize, challengeData.cookieX));
            }
            
            if (challengeData.cookieY <= 0 || challengeData.cookieY >= maxY - challengeData.cookieSize) {
                challengeData.velocityY = -challengeData.velocityY;
                challengeData.cookieY = Math.max(0, Math.min(maxY - challengeData.cookieSize, challengeData.cookieY));
            }
            
            // Update cookie position
            cookie.style.left = challengeData.cookieX + 'px';
            cookie.style.top = challengeData.cookieY + 'px';
            
            if (!challengeData.clicked) {
                challengeData.animationId = requestAnimationFrame(animate);
            }
        };
        
        // Cookie click handler
        cookie.addEventListener('click', () => {
            if (!challengeData.clicked) {
                challengeData.clicked = true;
                statusSpan.textContent = 'Clicked!';
                cookie.style.background = '#4CAF50';
                
                // Auto-verify
                setTimeout(() => {
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                }, 500);
            }
        });
        
        // Start animation
        challengeData.animationId = requestAnimationFrame(animate);
    }

    verify(challengeData) {
        return challengeData.clicked;
    }
}