export class DragDropChallenge {
    create() {
        const container = document.getElementById('challenge-container');
        
        container.innerHTML = `
            <div class="challenge-question">Drag the circle into the box</div>
            <div class="drag-challenge">
                <div class="draggable" id="draggable-item" style="left: 20px; top: 20px;">
                    ★
                </div>
                <div class="drop-zone" id="drop-zone">
                    Drop here
                </div>
            </div>
        `;

        this.setupDragAndDrop();
        
        return { completed: false };
    }

    setupDragAndDrop() {
        const draggable = document.getElementById('draggable-item');
        const dropZone = document.getElementById('drop-zone');
        let isDragging = false;
        let currentX;
        let currentY;
        let initialX;
        let initialY;
        let xOffset = 0;
        let yOffset = 0;

        draggable.addEventListener('touchstart', dragStart, {passive: false});
        draggable.addEventListener('touchend', dragEnd, {passive: false});
        draggable.addEventListener('touchmove', drag, {passive: false});
        draggable.addEventListener('mousedown', dragStart);
        draggable.addEventListener('mouseup', dragEnd);
        draggable.addEventListener('mousemove', drag);

        function dragStart(e) {
            if (e.type === "touchstart") {
                initialX = e.touches[0].clientX - xOffset;
                initialY = e.touches[0].clientY - yOffset;
            } else {
                initialX = e.clientX - xOffset;
                initialY = e.clientY - yOffset;
            }

            if (e.target === draggable) {
                isDragging = true;
            }
        }

        function dragEnd(e) {
            initialX = currentX;
            initialY = currentY;
            isDragging = false;

            const dropZoneRect = dropZone.getBoundingClientRect();
            const draggableRect = draggable.getBoundingClientRect();

            if (draggableRect.left < dropZoneRect.right &&
                draggableRect.right > dropZoneRect.left &&
                draggableRect.top < dropZoneRect.bottom &&
                draggableRect.bottom > dropZoneRect.top) {
                dropZone.classList.add('active');
                dropZone.textContent = '✓';
                draggable.style.display = 'none';
            }
        }

        function drag(e) {
            if (isDragging) {
                e.preventDefault();
                
                if (e.type === "touchmove") {
                    currentX = e.touches[0].clientX - initialX;
                    currentY = e.touches[0].clientY - initialY;
                } else {
                    currentX = e.clientX - initialX;
                    currentY = e.clientY - initialY;
                }

                xOffset = currentX;
                yOffset = currentY;

                draggable.style.transform = `translate(${currentX}px, ${currentY}px)`;
            }
        }
    }

    verify() {
        return document.getElementById('drop-zone').classList.contains('active');
    }
}