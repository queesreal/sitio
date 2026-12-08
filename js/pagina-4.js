(() => {
    const word = document.getElementById('real-display');
    const touchInput = window.matchMedia('(hover: none)');
    word.addEventListener('click', () => {
        if (!touchInput.matches) return;
        const active = word.classList.toggle('is-distorted');
        word.setAttribute('aria-pressed', String(active));
    });
    word.addEventListener('blur', () => {
        word.classList.remove('is-distorted');
        word.removeAttribute('aria-pressed');
    });
})();

// Validación del formulario de contacto (clases de validación de Bootstrap 5).
(() => {
    const form = document.querySelector('.contact-form.needs-validation');
    if (!form) return;
    form.addEventListener('submit', (event) => {
        if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            const firstInvalid = form.querySelector(':invalid:not(fieldset)');
            if (firstInvalid) firstInvalid.focus();
        }
        form.classList.add('was-validated');
    });
})();
