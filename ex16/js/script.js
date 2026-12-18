'use strict';

const tasks = [
    { text: 'Đọc chương HTML5 cơ bản', done: true },
    { text: 'Làm bài tập CSS Grid', done: false },
    { text: 'Quay video OBS nộp bài', done: false }
];

const listEl = document.getElementById('task-list');
const counterEl = document.getElementById('counter');
const formEl = document.getElementById('task-form');
const inputEl = document.getElementById('new-task');

function updateCounter() {
    const remaining = tasks.filter((task) => !task.done).length;
    counterEl.textContent = 'Còn ' + remaining + ' việc chưa hoàn thành';
}

function createItem(task) {
    const li = document.createElement('li');
    li.classList.toggle('done', task.done);
    const check = document.createElement('button');
    check.type = 'button';
    check.className = 'o-kiem';
    check.setAttribute('aria-pressed', String(task.done));
    check.setAttribute('aria-label', 'Đánh dấu hoàn thành: ' + task.text);
    const name = document.createElement('span');
    name.className = 'ten-viec';
    name.textContent = task.text;
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'nut-xoa';
    remove.textContent = 'Xoá';
    const toggle = () => {
        task.done = !task.done;
        render();
    };
    check.addEventListener('click', (event) => {
        event.stopPropagation();
        toggle();
    });
    li.addEventListener('click', toggle);
    remove.addEventListener('click', (event) => {
        event.stopPropagation();
        tasks.splice(tasks.indexOf(task), 1);
        render();
    });
    li.append(check, name, remove);
    return li;
}

function render() {
    listEl.replaceChildren(...tasks.map(createItem));
    updateCounter();
}

formEl.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = inputEl.value.trim();
    if (!text) return;
    tasks.push({ text, done: false });
    inputEl.value = '';
    render();
});

render();