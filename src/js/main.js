import '../sass/style.scss';

document.addEventListener("DOMContentLoaded", () => {
    const overlay = document.querySelector('.overlay');
    const mainMenu = document.querySelector('.header__menu');

    document.querySelector('.header__hamburger').addEventListener('click', () => {
        overlay.classList.remove('not-visible');
        mainMenu.classList.add('left-0');
    });
    document.querySelector('.header__close').addEventListener('click', () => {
        mainMenu.classList.remove('left-0');
        overlay.classList.add('not-visible');
    });
});