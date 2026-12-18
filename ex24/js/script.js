'use strict';

const planButtons = document.querySelectorAll('.plan-btn');

planButtons.forEach((btn) => {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', () => {
        planButtons.forEach((other) => {
            const chosen = other === btn;
            other.setAttribute('aria-pressed', String(chosen));
            other.closest('.plan-card').classList.toggle('selected', chosen);
        });
    });
});