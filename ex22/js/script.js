'use strict';

const toggle = document.getElementById('theme-toggle');
const statusText = document.getElementById('status-text');

function setTheme(isDark) {
    document.body.classList.toggle('toi', isDark);
    toggle.setAttribute('aria-pressed', String(isDark));
    statusText.textContent = isDark
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
}

toggle.addEventListener('click', () => {
    const isDark = !document.body.classList.contains('toi');
    setTheme(isDark);
    localStorage.setItem('ex22-theme', isDark ? 'toi' : 'sang');
});

const savedTheme = localStorage.getItem('ex22-theme');
const media = window.matchMedia('(prefers-color-scheme: dark)');
if (savedTheme) {
    setTheme(savedTheme === 'toi');
} else {
    setTheme(media.matches);
    media.addEventListener('change', (event) => {
        if (!localStorage.getItem('ex22-theme')) setTheme(event.matches);
    });
}