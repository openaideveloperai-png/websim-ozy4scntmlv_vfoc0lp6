export class ImageSelectChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        const items = ['apple', 'banana', 'car', 'cat', 'dog', 'flower'];
        const targetItem = items[Math.floor(Math.random() * items.length)];
        
        const challengeData = {
            target: targetItem,
            selected: []
        };

        container.innerHTML = `
            <div class="challenge-question">Click on all the ${targetItem}s</div>
            <div class="image-grid">
                ${items.map(item => `
                    <div class="image-item" data-item="${item}" style="background: ${this.getItemColor(item)}">
                        <span style="font-size: 40px;">${this.getItemEmoji(item)}</span>
                    </div>
                `).join('')}
            </div>
        `;

        container.querySelectorAll('.image-item').forEach(item => {
            item.addEventListener('click', () => {
                item.classList.toggle('selected');
                const itemType = item.dataset.item;
                if (item.classList.contains('selected')) {
                    challengeData.selected.push(itemType);
                } else {
                    challengeData.selected = challengeData.selected.filter(type => type !== itemType);
                }
            });
        });

        return challengeData;
    }

    verify(challengeData) {
        return challengeData.selected.every(item => item === challengeData.target) &&
               challengeData.selected.length > 0;
    }

    getItemEmoji(item) {
        const emojis = {
            apple: '🍎',
            banana: '🍌',
            car: '🚗',
            cat: '🐱',
            dog: '🐶',
            flower: '🌸'
        };
        return emojis[item] || '❓';
    }

    getItemColor(item) {
        const colors = {
            apple: '#ffebee',
            banana: '#fff9c4',
            car: '#e3f2fd',
            cat: '#fce4ec',
            dog: '#f3e5f5',
            flower: '#e8f5e9'
        };
        return colors[item] || '#f5f5f5';
    }
}