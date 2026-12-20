'use strict';

// Recursive-descent parser (không dùng eval):
// 1) tokenize: chỉ chấp nhận chữ số, dấu chấm và toán tử + - × ÷ % ( )
// 2) expr  := term (('+' | '-') term)*
//    term  := factor (('×' | '÷' | '%') factor)*
//    factor:= number | '(' expr ')' | ('+' | '-') factor
function tokenize(source) {
    const tokens = [];
    let i = 0;
    while (i < source.length) {
        const ch = source[i];
        if (/[0-9.]/.test(ch)) {
            let j = i;
            while (j < source.length && /[0-9.]/.test(source[j])) j++;
            const value = Number(source.slice(i, j));
            if (!Number.isFinite(value)) throw new Error('Số không hợp lệ');
            tokens.push({ type: 'num', value });
            i = j;
        } else if ('+-×÷%()'.includes(ch)) {
            tokens.push({ type: ch });
            i++;
        } else {
            throw new Error('Ký tự không hợp lệ');
        }
    }
    return tokens;
}

function evaluate(source) {
    const tokens = tokenize(source);
    let pos = 0;
    const peek = () => tokens[pos];

    function factor() {
        const token = peek();
        if (!token) throw new Error('Thiếu toán hạng');
        if (token.type === 'num') { pos++; return token.value; }
        if (token.type === '(') {
            pos++;
            const value = expr();
            if (!peek() || peek().type !== ')') throw new Error('Thiếu dấu đóng ngoặc');
            pos++;
            return value;
        }
        if (token.type === '-' || token.type === '+') {
            pos++;
            const value = factor();
            return token.type === '-' ? -value : value;
        }
        throw new Error('Biểu thức lỗi');
    }

    function term() {
        let value = factor();
        while (peek() && '×÷%'.includes(peek().type)) {
            const op = peek().type;
            pos++;
            const right = factor();
            if (op === '×') value *= right;
            else {
                if (right === 0) throw new Error('Chia cho 0');
                value = op === '÷' ? value / right : value % right;
            }
        }
        return value;
    }

    function expr() {
        let value = term();
        while (peek() && (peek().type === '+' || peek().type === '-')) {
            const op = peek().type;
            pos++;
            const right = term();
            value = op === '+' ? value + right : value - right;
        }
        return value;
    }

    const result = expr();
    if (pos !== tokens.length) throw new Error('Biểu thức lỗi');
    return result;
}

const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let input = '';

function refresh() {
    expressionEl.textContent = input || '0';
}

function handleKey(key) {
    if (key === 'C') {
        input = '';
        resultEl.textContent = '0';
        resultEl.classList.remove('loi');
    } else if (key === '=') {
        try {
            const value = evaluate(input);
            resultEl.textContent = String(Math.round(value * 1e10) / 1e10);
            resultEl.classList.remove('loi');
        } catch (error) {
            resultEl.textContent = error.message;
            resultEl.classList.add('loi');
        }
    } else {
        if (key === '.') {
            const segment = input.split(/[+\-×÷%()]/).pop();
            if (segment.includes('.')) return;
        }
        input += key;
    }
    refresh();
}

document.querySelectorAll('.ban-phim button').forEach((button) => {
    button.addEventListener('click', () => handleKey(button.dataset.key));
});

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const mapped = { Enter: '=', Escape: 'C', '*': '×', '/': '÷' }[event.key] || event.key;
    if (mapped === 'Backspace') {
        event.preventDefault();
        input = input.slice(0, -1);
        refresh();
        return;
    }
    if (mapped.length !== 1 || !'0123456789.+-×÷%()=C'.includes(mapped)) return;
    event.preventDefault();
    handleKey(mapped);
    const pressed = document.querySelector('.ban-phim button[data-key="' + mapped + '"]');
    if (pressed && !reduceMotion.matches) {
        pressed.classList.add('nhan');
        setTimeout(() => pressed.classList.remove('nhan'), 150);
    }
});

refresh();