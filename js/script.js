const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('#mobile-menu');
const mobileScreen = window.matchMedia('(max-width: 478px)');

if (hamburger && mobileMenu) {
    function setMenu(open) {
        hamburger.classList.toggle('is-open', open);
        mobileMenu.classList.toggle('is-open', open);
        hamburger.setAttribute('aria-expanded', String(open));
        hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }

    setMenu(false);

    hamburger.addEventListener('click', function () {
        const isOpen = mobileMenu.classList.contains('is-open');
        setMenu(!isOpen);
    });

    const menuLinks = mobileMenu.querySelectorAll('a');

    menuLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            setMenu(false);
        });
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && mobileMenu.classList.contains('is-open')) {
            setMenu(false);
            hamburger.focus();
        }
    });

    mobileScreen.addEventListener('change', function (event) {
        if (!event.matches) {
            setMenu(false);
        }
    });
}