'use strict';

const toggle = document.getElementById('theme-toggle');
const statusText = document.getElementById('status-text');

toggle.addEventListener('click', () => {
    document.body.classList.toggle('toi');
    const isDark = document.body.classList.contains('toi');
    toggle.setAttribute('aria-pressed', String(isDark));
    statusText.textContent = isDark
        ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
        : 'Đây là giao diện ở chế độ SÁNG (đang bật).';
});