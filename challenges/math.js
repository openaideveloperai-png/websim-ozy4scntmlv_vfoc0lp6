export class MathChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const a = Math.floor(Math.random() * 10) + 1;
        const b = Math.floor(Math.random() * 10) + 1;
        const operation = Math.random() > 0.5 ? '+' : '-';
        
        const challengeData = {
            answer: operation === '+' ? a + b : a - b
        };

        container.innerHTML = `
            <div class="challenge-question">Solve this math problem:</div>
            <div class="math-challenge">${a} ${operation} ${b} = ?</div>
            <input type="number" class="math-input" id="math-answer" placeholder="?">
        `;

        document.getElementById('math-answer').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const verifyBtn = document.getElementById('verify-btn');
                if (verifyBtn) verifyBtn.click();
            }
        });

        return challengeData;
    }

    verify(challengeData) {
        const userAnswer = parseInt(document.getElementById('math-answer').value);
        return userAnswer === challengeData.answer;
    }
}