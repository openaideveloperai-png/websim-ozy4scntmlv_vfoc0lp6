export class RobloxSimulatorChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            kidsCollected: 0,
            targetKids: 1000,
            autoCollector: false,
            collectorSpeed: 1,
            basementSize: 'small',
            upgradeCost: 100
        };

        container.innerHTML = `
            <div class="challenge-question">Roblox Basement Simulator</div>
            <div class="roblox-simulator">
                <div class="simulator-header">
                    <div class="roblox-icon">🧱</div>
                    <div class="simulator-title">
                        <strong>Basement Kids Collector</strong><br>
                        <small>Made with Roblox Studio™</small>
                    </div>
                </div>
                
                <div class="basement-area">
                    <div class="kids-counter">
                        <span id="kids-count">0</span> / 1000 kids collected
                    </div>
                    <div class="basement-visual">
                        <div class="basement-icon">🏠</div>
                        <div class="kids-running">👶👶👶</div>
                    </div>
                </div>
                
                <div class="collector-controls">
                    <button id="manual-collect-btn" class="collect-btn">
                        📦 Collect Kids (+<span id="collect-amount">1</span>)
                    </button>
                    <button id="auto-collect-btn" class="auto-btn" disabled>
                        🤖 Auto Collector (Cost: 100)
                    </button>
                    <button id="expand-basement-btn" class="expand-btn" disabled>
                        🔨 Expand Basement (Cost: 500)
                    </button>
                </div>
                
                <div class="simulator-stats">
                    <div>Collection Speed: <span id="collection-speed">1</span>/click</div>
                    <div>Basement Size: <span id="basement-size">Small</span></div>
                </div>
                
                <div class="progress-bar">
                    <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
                </div>
            </div>
        `;

        this.setupSimulatorEvents(challengeData);
        return challengeData;
    }

    setupSimulatorEvents(challengeData) {
        const manualBtn = document.getElementById('manual-collect-btn');
        const autoBtn = document.getElementById('auto-collect-btn');
        const expandBtn = document.getElementById('expand-basement-btn');
        
        // Check if buttons exist before adding event listeners
        if (!manualBtn || !autoBtn || !expandBtn) return;

        // Manual collection
        manualBtn.addEventListener('click', () => {
            challengeData.kidsCollected += challengeData.collectorSpeed;
            this.updateDisplay(challengeData);
            
            // Add visual feedback
            this.animateCollection();
            
            if (challengeData.kidsCollected >= challengeData.targetKids) {
                setTimeout(() => {
                    const verifyBtn = document.getElementById('verify-btn');
                    if (verifyBtn) verifyBtn.click();
                }, 500);
            }
        });

        // Auto collector upgrade
        autoBtn.addEventListener('click', () => {
            if (challengeData.kidsCollected >= 100 && !challengeData.autoCollector) {
                challengeData.kidsCollected -= 100;
                challengeData.autoCollector = true;
                challengeData.collectorSpeed = 5;
                
                this.startAutoCollection(challengeData);
                this.updateDisplay(challengeData);
            }
        });

        // Basement expansion
        expandBtn.addEventListener('click', () => {
            if (challengeData.kidsCollected >= 500 && challengeData.basementSize === 'small') {
                challengeData.kidsCollected -= 500;
                challengeData.basementSize = 'large';
                challengeData.collectorSpeed = 10;
                
                this.updateDisplay(challengeData);
            }
        });

        // Start with occasional random kids appearing
        this.simulateKidsJoining(challengeData);
    }

    startAutoCollection(challengeData) {
        const autoCollect = setInterval(() => {
            if (challengeData.autoCollector && challengeData.kidsCollected < challengeData.targetKids) {
                challengeData.kidsCollected += challengeData.collectorSpeed;
                this.updateDisplay(challengeData);
                
                if (challengeData.kidsCollected >= challengeData.targetKids) {
                    clearInterval(autoCollect);
                    setTimeout(() => {
                        const verifyBtn = document.getElementById('verify-btn');
                        if (verifyBtn) verifyBtn.click();
                    }, 500);
                }
            } else {
                clearInterval(autoCollect);
            }
        }, 1000);
    }

    simulateKidsJoining(challengeData) {
        const kidsJoining = setInterval(() => {
            if (challengeData.kidsCollected < challengeData.targetKids) {
                const randomKids = Math.floor(Math.random() * 3) + 1;
                challengeData.kidsCollected += randomKids;
                this.updateDisplay(challengeData);
                
                if (challengeData.kidsCollected >= challengeData.targetKids) {
                    clearInterval(kidsJoining);
                    setTimeout(() => {
                        const verifyBtn = document.getElementById('verify-btn');
                        if (verifyBtn) verifyBtn.click();
                    }, 500);
                }
            } else {
                clearInterval(kidsJoining);
            }
        }, 5000 + Math.random() * 5000);
    }

    animateCollection() {
        const basementVisual = document.querySelector('.basement-visual');
        basementVisual.style.transform = 'scale(1.1)';
        setTimeout(() => {
            basementVisual.style.transform = 'scale(1)';
        }, 200);
    }

    updateDisplay(challengeData) {
        const kidsCount = document.getElementById('kids-count');
        const collectAmount = document.getElementById('collect-amount');
        const collectionSpeed = document.getElementById('collection-speed');
        const basementSize = document.getElementById('basement-size');
        const autoBtn = document.getElementById('auto-collect-btn');
        const expandBtn = document.getElementById('expand-basement-btn');
        const progressFill = document.getElementById('progress-fill');

        // Check if elements exist before updating
        if (kidsCount) kidsCount.textContent = challengeData.kidsCollected;
        if (collectAmount) collectAmount.textContent = challengeData.collectorSpeed;
        if (collectionSpeed) collectionSpeed.textContent = challengeData.collectorSpeed;
        if (basementSize) basementSize.textContent = challengeData.basementSize.charAt(0).toUpperCase() + challengeData.basementSize.slice(1);

        // Update button states
        if (autoBtn) autoBtn.disabled = challengeData.autoCollector || challengeData.kidsCollected < 100;
        if (expandBtn) expandBtn.disabled = challengeData.basementSize === 'large' || challengeData.kidsCollected < 500;

        // Update progress bar
        if (progressFill) {
            const progress = Math.min((challengeData.kidsCollected / challengeData.targetKids) * 100, 100);
            progressFill.style.width = progress + '%';
        }

        // Update button text
        if (challengeData.autoCollector && autoBtn) {
            autoBtn.textContent = '✅ Auto Collector Active';
            autoBtn.style.background = '#4CAF50';
        }

        if (challengeData.basementSize === 'large' && expandBtn) {
            expandBtn.textContent = '✅ Basement Expanded';
            expandBtn.style.background = '#4CAF50';
        }
    }

    verify(challengeData) {
        return challengeData.kidsCollected >= challengeData.targetKids;
    }
}