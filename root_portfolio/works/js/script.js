"use strict";


window.addEventListener('load', () => {
    const splash = document.getElementById('splash');

    // 少し見せてから消す
    setTimeout(() => {
        splash.classList.add('fadeout');

        setTimeout(() => {
            splash.style.display = 'none';
        }, 3000); //  CSSのtransitionと同じ時間
    }, 1500); //  表示時間
});

// ページ離れるときに保存
window.addEventListener('beforeunload', () => {
    sessionStorage.setItem('scrollY', window.scrollY);
});

// 読み込み時に戻す
window.addEventListener('load', () => {
    const y = sessionStorage.getItem('scrollY');
    if (y !== null) {
        window.scrollTo(0, parseInt(y));
    }
});