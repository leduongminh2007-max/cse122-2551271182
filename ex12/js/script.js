'use strict';

const form = document.getElementById('form-lich');
const yearEl = document.querySelector('.nam');
const monthEl = document.querySelector('.thang');
const dayEl = document.querySelector('.ngay');
const weekdayEl = document.querySelector('.thu');
const greetingEl = document.getElementById('loi-chao');
const weekdayFormat = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

function renderCalendar(date) {
    yearEl.textContent = String(date.getFullYear());
    monthEl.textContent = 'Tháng ' + (date.getMonth() + 1);
    dayEl.textContent = String(date.getDate());
    weekdayEl.textContent = weekdayFormat.format(date);
}

function renderGreeting() {
    const hour = new Date().getHours();
    greetingEl.textContent = hour < 12
        ? 'Chào buổi sáng!'
        : hour < 18
            ? 'Chào buổi chiều!'
            : 'Chào buổi tối!';
}

form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const day = Number(document.getElementById('input-day').value);
    const month = Number(document.getElementById('input-month').value);
    const year = Number(document.getElementById('input-year').value);
    const maxDay = new Date(year, month, 0).getDate();
    const clampedDay = Math.min(day, maxDay);
    document.getElementById('input-day').value = String(clampedDay);
    renderCalendar(new Date(year, month - 1, clampedDay));
});

const today = new Date();
document.getElementById('input-day').value = String(today.getDate());
document.getElementById('input-month').value = String(today.getMonth() + 1);
document.getElementById('input-year').value = String(today.getFullYear());
renderCalendar(today);
renderGreeting();
setInterval(renderGreeting, 60000);