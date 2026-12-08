(() => {
    const button = document.querySelector('.discover-button');
    const continuation = document.getElementById('home-continuation');
    const destination = document.getElementById('antes');
    button.addEventListener('click', () => {
        continuation.hidden = false;
        button.setAttribute('aria-expanded', 'true');
        destination.focus({ preventScroll: true });
        // The link's default action updates #antes and scrolls to the revealed section.
    });
})();
