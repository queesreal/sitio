(() => {
    const header = document.querySelector('.site-header');
    const button = header?.querySelector('.menu-toggle');
    const navigation = header?.querySelector('#header-navigation');
    if (!button || !navigation) return;

    const compact = window.matchMedia('(max-width: 900px)');
    function setOpen(open, restoreFocus = false) {
        header.classList.toggle('menu-open', open);
        button.setAttribute('aria-expanded', String(open));
        button.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
        if (restoreFocus) button.focus();
    }

    header.classList.add('navigation-ready');
    setOpen(false);
    button.addEventListener('click', () => {
        if (compact.matches) setOpen(button.getAttribute('aria-expanded') !== 'true');
    });
    navigation.addEventListener('click', event => {
        if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
            event.preventDefault();
            setOpen(false, true);
        }
    });
    document.addEventListener('pointerdown', event => {
        if (button.getAttribute('aria-expanded') === 'true' && !header.contains(event.target)) {
            setOpen(false);
        }
    });
    compact.addEventListener('change', event => {
        const restoreFocus = event.matches && navigation.contains(document.activeElement);
        setOpen(false, restoreFocus);
    });
})();
