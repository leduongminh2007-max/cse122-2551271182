'use strict';

const sampleImage = document.getElementById('sample-image');
const buttons = document.querySelectorAll('.button-bar button');
const fxStatus = document.getElementById('fx-status');

function applyFilter(button) {
    buttons.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    sampleImage.className = button.dataset.fx;
    fxStatus.textContent = 'Hiệu ứng đang áp dụng: ' + button.textContent;
}

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        applyFilter(button);
        localStorage.setItem('ex20-fx', button.dataset.fx);
    });
});

const savedFx = localStorage.getItem('ex20-fx');
const savedButton = Array.from(buttons).find((btn) => btn.dataset.fx === savedFx);
if (savedButton) applyFilter(savedButton);