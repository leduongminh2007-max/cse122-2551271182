'use strict';

const sampleImage = document.getElementById('sample-image');
const buttons = document.querySelectorAll('.button-bar button');

buttons.forEach((button) => {
    button.addEventListener('click', () => {
        buttons.forEach((btn) => {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        });
        button.classList.add('active');
        button.setAttribute('aria-pressed', 'true');
        sampleImage.className = button.dataset.fx;
    });
});