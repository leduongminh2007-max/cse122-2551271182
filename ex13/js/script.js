'use strict';

const digits = Array.from(document.querySelectorAll('.digit'));
const greetingEl = document.getElementById('greeting');

function capNhat() {
    const now = new Date();
    const chars = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .flatMap((n) => [Math.floor(n / 10), n % 10]);
    digits.forEach((img, index) => {
        const file = '0' + chars[index] + '.gif';
        if (!img.getAttribute('src').endsWith(file)) {
            img.src = 'images/' + file;
        }
    });
    const hour = now.getHours();
    greetingEl.textContent = hour < 12
        ? 'Chào buổi sáng'
        : hour < 18
            ? 'Chào buổi chiều'
            : 'Chào buổi tối';
}

for (let i = 0; i <= 9; i++) {
    const preloaded = new Image();
    preloaded.src = 'images/0' + i + '.gif';
}

capNhat();
setInterval(capNhat, 1000);