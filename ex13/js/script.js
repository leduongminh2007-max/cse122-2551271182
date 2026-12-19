'use strict';

const digits = Array.from(document.querySelectorAll('.digit'));
const greetingEl = document.getElementById('greeting');
const clockText = document.getElementById('clock-text');
let lastMinute = -1;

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
    if (now.getMinutes() !== lastMinute) {
        lastMinute = now.getMinutes();
        clockText.textContent = 'Bây giờ là ' + now.getHours() + ' giờ ' + now.getMinutes() + ' phút';
    }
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
let timerId = setInterval(capNhat, 1000);

document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        clearInterval(timerId);
    } else {
        capNhat();
        timerId = setInterval(capNhat, 1000);
    }
});