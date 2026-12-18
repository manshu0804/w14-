// 點擊 Hero 區域切換醒來/睡覺動態
const hero = document.getElementById('hero');

if (hero) {
    hero.addEventListener('click', () => {
        hero.classList.toggle('awake');
    });
}
