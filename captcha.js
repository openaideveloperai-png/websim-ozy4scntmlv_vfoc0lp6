import { ImageSelectChallenge } from './challenges/imageSelect.js';
import { MathChallenge } from './challenges/math.js';
import { DragDropChallenge } from './challenges/dragDrop.js';
import { GeometryDashChallenge } from './challenges/geometryDash.js';
import { ClickerChallenge } from './challenges/clicker.js';
import { PingPongChallenge } from './challenges/pingPong.js';
import { SpeechChallenge } from './challenges/speechChallenge.js';
import { MovingCookieChallenge } from './challenges/movingCookie.js';
import { EatingNuggetChallenge } from './challenges/eatingNugget.js';
import { RobloxSimulatorChallenge } from './challenges/robloxSimulator.js';
import { HomerJumpChallenge } from './challenges/homerJump.js';
import { PetNikoChallenge } from './challenges/petNiko.js';
import { FinishLyricsChallenge } from './challenges/finishLyrics.js';
import { LollipopChallenge } from './challenges/lollipop.js';
import { JumpscareChallenge } from './challenges/jumpscare.js';
import { PandemoniumMinigameChallenge } from './challenges/pandemonium.js';
import { StickmanBattleChallenge } from './challenges/stickmanBattle.js';

class CaptchaChallenge {
    constructor() {
        this.currentChallenge = null;
        this.challengeData = null;
        this.challengeModules = {
            imageSelect: new ImageSelectChallenge(),
            math: new MathChallenge(),
            dragDrop: new DragDropChallenge(),
            geometryDash: new GeometryDashChallenge(),
            clicker: new ClickerChallenge(),
            pingPong: new PingPongChallenge(),
            speech: new SpeechChallenge(),
            movingCookie: new MovingCookieChallenge(),
            eatingNugget: new EatingNuggetChallenge(),
            robloxSimulator: new RobloxSimulatorChallenge(),
            homerJump: new HomerJumpChallenge(),
            petNiko: new PetNikoChallenge(),
            finishLyrics: new FinishLyricsChallenge(),
            lollipop: new LollipopChallenge(),
            jumpscare: new JumpscareChallenge(),
            pandemonium: new PandemoniumMinigameChallenge(),
            stickmanBattle: new StickmanBattleChallenge()
        };
        this.init();
    }

    init() {
        this.loadNewChallenge();
        document.getElementById('verify-btn').addEventListener('click', () => this.verify());
        document.getElementById('refresh-btn').addEventListener('click', () => this.loadNewChallenge());
    }

    loadNewChallenge() {
        const challenges = Object.keys(this.challengeModules);
        const randomChallenge = challenges[Math.floor(Math.random() * challenges.length)];
        
        this.hideResult();
        this.currentChallenge = randomChallenge;
        
        const module = this.challengeModules[randomChallenge];
        this.challengeData = module.create();
    }

    verify() {
        const module = this.challengeModules[this.currentChallenge];
        if (!module) return;

        const isCorrect = module.verify(this.challengeData);
        if (isCorrect !== null) {
            this.showResult(isCorrect);
        }
    }

    showResult(success) {
        const resultDiv = document.getElementById('result-message');
        resultDiv.className = 'result-message show ' + (success ? 'success' : 'error');
        resultDiv.textContent = success ? '✓ Verification successful!' : '✗ Try again!';
        
        if (success) {
            setTimeout(() => this.loadNewChallenge(), 2000);
        }
    }

    hideResult() {
        const resultDiv = document.getElementById('result-message');
        if (resultDiv) {
            resultDiv.className = 'result-message';
        }
    }
}

// Initialize the CAPTCHA
new CaptchaChallenge();