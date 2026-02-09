export class FinishLyricsChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const challengeData = {
            correctAnswer: "came to this strange world hoping I could learn a bit 'bout how to give and take"
        };

        container.innerHTML = `
            <div class="challenge-question">Finish the lyrics:</div>
            <div class="lyrics-challenge">
                <p class="lyrics-line">I'm a new soul, I ______</p>
                <input type="text" class="lyrics-input" id="lyrics-answer" placeholder="Finish the lyrics..." autocomplete="off">
                <div class="lyrics-image-container">
                    <img src="019c40b3-2691-7540-b9a8-5836a82d6d27.jpg" alt="Cat-Owl Hybrid" class="lyrics-image">
                </div>
            </div>
        `;

        const input = document.getElementById('lyrics-answer');
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const verifyBtn = document.getElementById('verify-btn');
                if (verifyBtn) verifyBtn.click();
            }
        });

        return challengeData;
    }

    verify(challengeData) {
        const userAnswer = document.getElementById('lyrics-answer').value.trim().toLowerCase();
        const correct = challengeData.correctAnswer.toLowerCase();
        return userAnswer === correct;
    }
}