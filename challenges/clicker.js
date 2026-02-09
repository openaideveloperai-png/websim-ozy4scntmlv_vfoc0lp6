export class ClickerChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            clicks: 0,
            multiplier: 1,
            upgradeLevel: 0,
            maxUpgrades: 3,
            upgradeCost: 10,
            targetClicks: 2763
        };

        container.innerHTML = `
            <div class="challenge-question">Clicker Challenge: Reach 2763 clicks</div>
            <div class="clicker-game">
                <div class="clicker-stats">
                    <div class="clicks-display">Clicks: <span id="clicks-count">0</span></div>
                    <div class="multiplier-display">Multiplier: x<span id="multiplier-value">1</span></div>
                </div>
                <button id="click-btn" class="click-btn">Click for ${challengeData.multiplier} point${challengeData.multiplier > 1 ? 's' : ''}</button>
                <button id="upgrade-btn" class="upgrade-btn">Upgrade (x1.5) - Cost: ${challengeData.upgradeCost}</button>
                <div class="progress-bar">
                    <div class="progress-fill" id="progress-fill" style="width: 0%"></div>
                </div>
                <div class="target-display">Target: 2763 clicks</div>
            </div>
        `;

        this.setupClickerEvents(challengeData);
        return challengeData;
    }

    setupClickerEvents(challengeData) {
        const clickBtn = document.getElementById('click-btn');
        const upgradeBtn = document.getElementById('upgrade-btn');
        
        clickBtn.addEventListener('click', () => {
            challengeData.clicks += challengeData.multiplier;
            this.updateDisplay(challengeData);
            
            if (challengeData.clicks >= 2763) {
                const verifyBtn = document.getElementById('verify-btn');
                if (verifyBtn) verifyBtn.click();
            }
        });

        upgradeBtn.addEventListener('click', () => {
            if (challengeData.clicks >= challengeData.upgradeCost && 
                challengeData.upgradeLevel < challengeData.maxUpgrades) {
                
                challengeData.clicks -= challengeData.upgradeCost;
                challengeData.upgradeLevel++;
                challengeData.multiplier *= 1.5;
                challengeData.upgradeCost *= 10;
                
                this.updateDisplay(challengeData);
            }
        });
    }

    updateDisplay(challengeData) {
        document.getElementById('clicks-count').textContent = challengeData.clicks;
        document.getElementById('multiplier-value').textContent = challengeData.multiplier.toFixed(1);
        
        const clickBtn = document.getElementById('click-btn');
        clickBtn.textContent = `Click for ${challengeData.multiplier} point${challengeData.multiplier > 1 ? 's' : ''}`;
        
        const upgradeBtn = document.getElementById('upgrade-btn');
        if (challengeData.upgradeLevel >= challengeData.maxUpgrades) {
            upgradeBtn.textContent = 'Max Upgrades Reached';
            upgradeBtn.disabled = true;
            upgradeBtn.style.opacity = '0.5';
        } else {
            upgradeBtn.textContent = `Upgrade (x1.5) - Cost: ${challengeData.upgradeCost}`;
            upgradeBtn.disabled = challengeData.clicks < challengeData.upgradeCost;
        }
        
        const progress = Math.min((challengeData.clicks / 2763) * 100, 100);
        document.getElementById('progress-fill').style.width = progress + '%';
    }

    verify(challengeData) {
        return challengeData.clicks >= 2763;
    }
}