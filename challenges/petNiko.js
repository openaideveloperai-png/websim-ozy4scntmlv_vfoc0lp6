export class PetNikoChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            pets: 0,
            targetPets: 100000
        };

        container.innerHTML = `
            <div class="challenge-question">Pet Niko 100,000 times!</div>
            <div class="pet-niko-container">
                <div class="niko-image-container">
                    <img src="019c3eca-edf3-746f-9ca0-b4243aeea1ea.webp" class="niko-image" id="niko-image" alt="Niko">
                </div>
                <div class="pet-counter">
                    <div class="pet-count-display">Pets: <span id="pet-count">0</span> / 100,000</div>
                    <div class="pet-progress">
                        <div class="pet-progress-bar" id="pet-progress-bar" style="width: 0%"></div>
                    </div>
                </div>
                <div class="pet-instructions">Click on Niko to pet!</div>
            </div>
        `;

        this.setupPetting(challengeData);
        return challengeData;
    }

    setupPetting(challengeData) {
        const nikoImage = document.getElementById('niko-image');
        const petCount = document.getElementById('pet-count');
        const progressBar = document.getElementById('pet-progress-bar');

        nikoImage.addEventListener('click', () => {
            if (challengeData.pets < challengeData.targetPets) {
                challengeData.pets++;
                petCount.textContent = challengeData.pets.toLocaleString();
                
                // Update progress bar
                const progress = (challengeData.pets / challengeData.targetPets) * 100;
                progressBar.style.width = progress + '%';
                
                // Add a small animation
                nikoImage.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    nikoImage.style.transform = 'scale(1)';
                }, 100);
                
                // Check if completed
                if (challengeData.pets >= challengeData.targetPets) {
                    setTimeout(() => {
                        const verifyBtn = document.getElementById('verify-btn');
                        if (verifyBtn) verifyBtn.click();
                    }, 500);
                }
            }
        });
    }

    verify(challengeData) {
        return challengeData.pets >= challengeData.targetPets;
    }
}