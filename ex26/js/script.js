'use strict';
// Validate with the native API and show the result via textContent (no XSS).
const form = document.getElementById('frmClb');
const result = document.getElementById('ketQua');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  const name = document.getElementById('hoTen').value.trim();
  const studentId = document.getElementById('maSv').value.trim();
  const className = document.getElementById('lop').value;
  const skill = form.querySelector('input[name="kn"]:checked');
  result.textContent = `Đăng ký thành công: ${name} (${studentId} - ${className}) | Kỹ năng: ${skill ? skill.value : ''}`;
  result.classList.remove('d-none');
});
form.addEventListener('reset', () => {
  result.textContent = '';
  result.classList.add('d-none');
});
