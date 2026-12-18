'use strict';

const wonders = [
    { img: '1-vinh-ha-long.jpg', alt: 'Vịnh Hạ Long', width: 1280, height: 855, title: 'Vịnh Hạ Long', desc: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.' },
    { img: '2-son-doong.jpg', alt: 'Hang Sơn Đoòng', width: 768, height: 1024, title: 'Hang Sơn Đoòng', desc: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.' },
    { img: '3-thac-ban-gioc.jpg', alt: 'Thác Bản Giốc', width: 1280, height: 960, title: 'Thác Bản Giốc', desc: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.' },
    { img: '4-fansipan.jpg', alt: 'Fansipan', width: 1280, height: 854, title: 'Fansipan', desc: '"Mái nhà Đông Dương", cao 3.147 m, thuộc Lào Cai.' },
    { img: '5-mekong.jpg', alt: 'Đồng bằng sông Cửu Long', width: 1280, height: 853, title: 'Đồng bằng sông Cửu Long', desc: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.' },
    { img: '6-phong-nha.jpg', alt: 'Động Phong Nha', width: 1280, height: 763, title: 'Động Phong Nha', desc: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.' }
];

function createCard(wonder, index) {
    const card = document.createElement('article');
    card.className = 'the';
    const img = document.createElement('img');
    img.src = 'images/' + wonder.img;
    img.alt = wonder.alt;
    img.width = wonder.width;
    img.height = wonder.height;
    img.decoding = 'async';
    if (index === 0) {
        img.fetchPriority = 'high';
    } else {
        img.loading = 'lazy';
    }
    const heading = document.createElement('h2');
    heading.textContent = (index + 1) + '. ' + wonder.title;
    const desc = document.createElement('p');
    desc.textContent = wonder.desc;
    card.append(img, heading, desc);
    return card;
}

const grid = document.getElementById('wonder-grid');
grid.replaceChildren(...wonders.map(createCard));