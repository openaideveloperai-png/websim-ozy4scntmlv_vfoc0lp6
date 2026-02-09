export class GeometryDashChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        container.innerHTML = `
            <div class="challenge-question">Extreme Demon Challenge</div>
            <div class="geometry-dash-challenge">
                <div class="demon-info">
                    <div class="demon-icon">🌊</div>
                    <div class="demon-text">
                        <strong>Tidal Wave</strong><br>
                        <small>Extreme Demon • Share screen</small>
                    </div>
                </div>
                <button id="accept-demon-btn" class="accept-demon-btn">Accept Challenge</button>
            </div>
        `;

        document.getElementById('accept-demon-btn').addEventListener('click', () => {
            this.showGeometryDashModal();
        });

        return { completed: false };
    }

    showGeometryDashModal() {
        const modal = document.createElement('div');
        modal.className = 'modal';
        modal.innerHTML = `
            <div class="modal-content">
                <h3>Extreme Demon Challenge</h3>
                <p>Beat Tidal Wave on Geometry Dash (share your screen) to prove you are not a robot.</p>
                <div class="geometry-dash-controls">
                    <button id="start-share-btn" class="start-share-btn">Start Screen Share</button>
                    <button id="complete-btn" class="complete-btn" disabled>I Beat It!</button>
                </div>
                <div id="share-status" class="share-status hidden">Sharing... Show us that demon!</div>
                <div id="gd-timer" class="gd-timer">00:00</div>
                <div id="gd-instructions" class="gd-instructions">
                    <p>1. Open Geometry Dash on your device</p>
                    <p>2. Navigate to Tidal Wave (Extreme Demon)</p>
                    <p>3. Click "Start Screen Share" to share your screen</p>
                    <p>4. Beat the level to unlock the complete button</p>
                </div>
            </div>
        `;
        document.body.appendChild(modal);

        let startTime = null;
        let timerInterval = null;

        document.getElementById('start-share-btn').addEventListener('click', () => {
            const status = document.getElementById('share-status');
            const completeBtn = document.getElementById('complete-btn');
            const timer = document.getElementById('gd-timer');
            
            status.classList.remove('hidden');
            document.getElementById('start-share-btn').textContent = 'Sharing...';
            completeBtn.disabled = true;
            
            // Start timer
            startTime = Date.now();
            timerInterval = setInterval(() => {
                const elapsed = Date.now() - startTime;
                const minutes = Math.floor(elapsed / 60000);
                const seconds = Math.floor((elapsed % 60000) / 1000);
                timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }, 100);
            
            // Simulate screen share
            setTimeout(() => {
                status.textContent = 'Screen shared! Now beat Tidal Wave!';
                // Enable complete button after 3 minutes (180000ms) to match actual level length
                setTimeout(() => {
                    completeBtn.disabled = false;
                    completeBtn.style.background = '#4CAF50';
                    completeBtn.textContent = 'I Actually Beat It!';
                }, 180000);
            }, 1500);
        });

        document.getElementById('complete-btn').addEventListener('click', () => {
            if (!document.getElementById('complete-btn').disabled) {
                clearInterval(timerInterval);
                modal.remove();
                // Notify main captcha that challenge is complete
                const verifyBtn = document.getElementById('verify-btn');
                if (verifyBtn) verifyBtn.click();
            }
        });
    }

    verify() {
        // Geometry Dash challenge has its own completion flow
        return null;
    }
}