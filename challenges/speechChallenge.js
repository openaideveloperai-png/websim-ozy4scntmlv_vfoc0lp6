export class SpeechChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const words = ['Orange', 'Banana', 'Computer', 'Elephant', 'Rainbow', 'Butterfly', 'Mountain', 'Ocean', 'Star'];
        const ohioCount = 100;
        
        const challengeData = {
            words: words,
            currentWord: 0,
            ohioCount: 0,
            targetOhio: ohioCount,
            mistakes: 0,
            isListening: false,
            recognition: null
        };

        container.innerHTML = `
            <div class="challenge-question">Repeat after me! (Microphone required)</div>
            <div class="speech-challenge">
                <div class="speech-status" id="speech-status">Click start to begin</div>
                <div class="current-word" id="current-word">Ready?</div>
                <div class="progress-info">
                    <div>Words: <span id="word-progress">0</span>/9</div>
                    <div>Ohio count: <span id="ohio-progress">0</span>/100</div>
                </div>
                <div class="mistakes-counter">
                    Mistakes: <span id="mistakes-count">0</span>
                </div>
                <button id="start-speech-btn" class="start-speech-btn">Start Challenge</button>
            </div>
        `;

        this.setupSpeechRecognition(challengeData);
        return challengeData;
    }

    setupSpeechRecognition(challengeData) {
        const startBtn = document.getElementById('start-speech-btn');
        const statusDiv = document.getElementById('speech-status');
        const wordDiv = document.getElementById('current-word');
        const wordProgress = document.getElementById('word-progress');
        const ohioProgress = document.getElementById('ohio-progress');
        const mistakesSpan = document.getElementById('mistakes-count');

        // Check if browser supports speech recognition
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (!SpeechRecognition) {
            statusDiv.textContent = 'Speech recognition not supported in this browser';
            startBtn.disabled = true;
            return;
        }

        challengeData.recognition = new SpeechRecognition();
        challengeData.recognition.continuous = true;
        challengeData.recognition.interimResults = false;
        challengeData.recognition.lang = 'en-US';

        challengeData.recognition.onresult = (event) => {
            const transcript = event.results[event.results.length - 1][0].transcript.trim().toLowerCase();
            
            if (challengeData.currentWord < 9) {
                // Word repetition phase
                const targetWord = challengeData.words[challengeData.currentWord].toLowerCase();
                if (transcript === targetWord) {
                    challengeData.currentWord++;
                    wordProgress.textContent = challengeData.currentWord;
                    
                    if (challengeData.currentWord < 9) {
                        setTimeout(() => this.speakNextWord(challengeData), 1000);
                    } else {
                        // Start Ohio phase
                        setTimeout(() => this.startOhioPhase(challengeData), 1000);
                    }
                } else {
                    challengeData.mistakes++;
                    mistakesSpan.textContent = challengeData.mistakes;
                    statusDiv.textContent = `Try again! Say "${challengeData.words[challengeData.currentWord]}"`;
                    setTimeout(() => this.speakNextWord(challengeData), 1500);
                }
            } else {
                // Ohio phase
                if (transcript === '67 ohio') {
                    challengeData.ohioCount++;
                    ohioProgress.textContent = challengeData.ohioCount;
                    
                    if (challengeData.ohioCount >= 100) {
                        challengeData.recognition.stop();
                        const verifyBtn = document.getElementById('verify-btn');
                        if (verifyBtn) verifyBtn.click();
                    } else {
                        statusDiv.textContent = `Keep going! Say "67 ohio"`;
                    }
                } else {
                    challengeData.mistakes++;
                    mistakesSpan.textContent = challengeData.mistakes;
                    statusDiv.textContent = 'Say "67 ohio"!';
                }
            }
        };

        challengeData.recognition.onerror = (event) => {
            statusDiv.textContent = 'Error: ' + event.error;
            challengeData.isListening = false;
        };

        challengeData.recognition.onend = () => {
            if (challengeData.isListening) {
                challengeData.recognition.start(); // Restart if still in challenge
            }
        };

        startBtn.addEventListener('click', () => {
            challengeData.isListening = true;
            startBtn.style.display = 'none';
            this.speakNextWord(challengeData);
        });
    }

    speakNextWord(challengeData) {
        if (challengeData.currentWord < 9) {
            const word = challengeData.words[challengeData.currentWord];
            document.getElementById('current-word').textContent = word;
            document.getElementById('speech-status').textContent = 'Listening...';
            
            // Use speech synthesis to say the word
            const utterance = new SpeechSynthesisUtterance(word);
            utterance.rate = 0.8;
            speechSynthesis.speak(utterance);
        }
    }

    startOhioPhase(challengeData) {
        document.getElementById('current-word').textContent = '67 ohio';
        document.getElementById('speech-status').textContent = 'Say "67 ohio" 100 times!';
        
        const utterance = new SpeechSynthesisUtterance('67 ohio');
        utterance.rate = 0.8;
        speechSynthesis.speak(utterance);
    }

    verify(challengeData) {
        return challengeData.ohioCount >= 100;
    }
}