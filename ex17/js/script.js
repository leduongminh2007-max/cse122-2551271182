'use strict';

const form = document.getElementById('signup-form');
const statusEl = document.getElementById('form-status');
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const fields = [
    {
        id: 'full-name',
        validate: (value) => value.trim().length >= 2 ? '' : 'Họ tên phải có ít nhất 2 ký tự'
    },
    {
        id: 'email',
        validate: (value) => emailPattern.test(value.trim()) ? '' : 'Email không hợp lệ (thiếu tên miền)'
    },
    {
        id: 'password',
        validate: (value) => value.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự'
    },
    {
        id: 'confirm-password',
        validate: (value) => {
            if (!value) return 'Vui lòng xác nhận mật khẩu';
            return value === document.getElementById('password').value ? '' : 'Mật khẩu xác nhận không khớp';
        }
    }
];

function checkField(field) {
    const input = document.getElementById(field.id);
    const feedback = document.getElementById('tb-' + field.id);
    const error = field.validate(input.value);
    input.setAttribute('aria-invalid', String(Boolean(error)));
    input.setAttribute('aria-describedby', feedback.id);
    input.classList.toggle('loi', Boolean(error));
    input.classList.toggle('ok', !error);
    feedback.classList.toggle('loi', Boolean(error));
    feedback.classList.toggle('ok', !error);
    feedback.textContent = error ? '✗ ' + error : '✓ Hợp lệ';
    return !error;
}

const toggleBtn = document.getElementById('toggle-password');
toggleBtn.addEventListener('click', () => {
    const pass = document.getElementById('password');
    const show = pass.type === 'password';
    pass.type = show ? 'text' : 'password';
    toggleBtn.textContent = show ? 'Ẩn' : 'Hiện';
    toggleBtn.setAttribute('aria-pressed', String(show));
});

fields.forEach((field) => {
    document.getElementById(field.id).addEventListener('input', () => {
        statusEl.textContent = '';
        statusEl.classList.remove('ok', 'loi');
        form.classList.remove('hop-le');
        checkField(field);
        if (field.id === 'password') {
            const confirm = fields[3];
            if (document.getElementById(confirm.id).value) checkField(confirm);
        }
    });
});

form.addEventListener('submit', (event) => {
    event.preventDefault();
    const results = fields.map(checkField);
    const allValid = results.every(Boolean);
    form.classList.toggle('hop-le', allValid);
    if (!allValid) {
        document.getElementById(fields[results.indexOf(false)].id).focus();
    }
    statusEl.classList.toggle('ok', allValid);
    statusEl.classList.toggle('loi', !allValid);
    statusEl.textContent = allValid
        ? '✓ Dữ liệu hợp lệ, sẵn sàng gửi.'
        : '✗ Vui lòng sửa các trường báo lỗi phía trên.';
    if (allValid) statusEl.focus();
});