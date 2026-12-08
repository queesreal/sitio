(() => {
    // Answer key supplied for this collection: first photo real, all others AI.
    // ardilla-2.jpeg is actually the eye detail of chica.jpg; keep its original filename.
    const questions = [
        {
            image: '../imgs/ardilla.jpg', answer: 'real',
            title: 'Una escena sorprendente también puede ser real',
            where: 'Mirá al fotógrafo, la cámara y la ardilla sobre la rama. Observá cómo se relacionan con el bosque y con la luz de la escena.',
            observe: 'El pelaje, la corteza y el equipo fotográfico conservan detalles reconocibles. La proximidad del animal puede resultar inusual, pero una situación poco habitual no es una prueba de generación con IA.',
            why: 'En esta selección, esta imagen corresponde a una fotografía real. La apariencia por sí sola no alcanza para confirmar el origen de una foto: fuera del juego, buscá la publicación original y su contexto.',
            detail: null
        },
        {
            image: '../imgs/chica.jpg', answer: 'ai',
            title: 'La pista está en los ojos',
            where: 'Ampliá la zona de los ojos y observá la parte oscura del centro de cada uno. Mirá por separado los reflejos de luz y los contornos de las pupilas.',
            observe: 'En el centro de los ojos aparecen contornos irregulares, parecidos a pequeñas estrellas. Las zonas oscuras tienen salientes y hendiduras que se distinguen mejor en la imagen ampliada.',
            why: 'En este ejemplo, la generación reproduce el aspecto general del retrato, pero deforma la geometría de los ojos. La pista está en los contornos con forma de estrella de las pupilas. Es un indicio para este caso, no una regla infalible para cualquier retrato.',
            detail: '../imgs/ardilla-2.jpeg', detailAlt: 'Detalle de los ojos de la chica, con contornos irregulares en las pupilas.', detailCaption: 'Detalle ampliado de los ojos'
        },
        {
            image: '../imgs/papa.jpg', answer: 'ai',
            title: 'Revisá la ropa y los accesorios',
            where: 'Los fotógrafos suelen tomar varias fotos de un mismo acontecimiento. Buscá la imagen mediante una búsqueda por imágenes y revisá los resultados similares. Compará los detalles de la ropa: en distintas fotos de una misma prenda deberían mantenerse el cuello, los cierres y las costuras.\n\nEn este caso, prestá atención al cuello de la campera blanca, al cierre, a las secciones acolchadas y a la zona de la cintura. La imagen complementaria te permite comparar esos elementos entre las distintas versiones.',
            observe: 'A primera vista, las imágenes parecen mostrar al Papa con la misma campera blanca. Sin embargo, al compararlas, cambian la forma del cuello, los cierres, la distribución de las secciones acolchadas y los detalles de la cintura. No son cambios de postura o de iluminación: cambian los elementos que forman la prenda.',
            why: 'Esta imagen forma parte de una serie generada con IA. Las versiones mantienen la idea general —el Papa con una campera blanca y voluminosa—, pero presentan prendas con detalles diferentes. El rostro reconocible y las texturas convincentes hacen que la escena parezca real; al comparar las versiones, se ven las diferencias en la construcción de la ropa.',
            detail: '../imgs/papa-2.jpg', detailAlt: 'Dos variantes del ejemplo del abrigo blanco, con flechas sobre detalles del cuello y de la ropa.', detailCaption: 'Otras variantes del ejemplo, con detalles señalados'
        },
        {
            image: '../imgs/chico.jpeg', answer: 'ai',
            title: 'La pista está en los anteojos',
            where: 'Mirá el puente de los anteojos y las pequeñas piezas que apoyan sobre la nariz. Seguí cómo se conectan con el marco.',
            observe: 'Los apoyos de la nariz presentan formas y uniones poco claras. En la ampliación están señalados con recuadros rojos: compará su forma y su conexión con la estructura de los anteojos.',
            why: 'La IA puede reproducir un rostro muy convincente y, al mismo tiempo, resolver de forma extraña piezas pequeñas de un objeto. En este retrato sintético, el detalle de los anteojos es la pista que conviene revisar.',
            detail: '../imgs/chico-2.jpeg', detailAlt: 'Ampliación de los anteojos del chico, con recuadros rojos alrededor de los apoyos de la nariz.', detailCaption: 'Detalle ampliado de los anteojos'
        },
        {
            image: '../imgs/sombra.jpeg', answer: 'ai',
            title: 'Seguí la luz y las sombras',
            where: 'Observá la sombra que cruza la camiseta. Compará su borde y su dirección con la luz sobre el rostro, el pelo y los brazos.',
            observe: 'Una franja oscura con un borde muy marcado cruza la camiseta, mientras el rostro recibe otra distribución de luz. Seguí ese borde y preguntate si la iluminación de todas las partes resulta coherente.',
            why: 'Esta imagen fue generada con IA. Las relaciones entre luces y sombras son una pista para analizar este ejemplo, pero una sombra llamativa, por sí sola, no prueba el origen de una fotografía. También hace falta revisar su fuente y su contexto.',
            detail: null
        }
    ];
    const byId = id => document.getElementById(id);
    const photo = byId('quiz-photo');
    const detailPhoto = byId('quiz-detail-image');
    const info = byId('quiz-info');
    const infoButton = byId('quiz-info-button');
    const next = byId('quiz-next');
    const previous = byId('quiz-previous');
    const restart = byId('quiz-restart');
    const answers = Array(questions.length).fill(null);
    let current = 0;

    function closeInfo() {
        info.hidden = true;
        infoButton.setAttribute('aria-expanded', 'false');
    }
    function score() {
        return {
            answered: answers.filter(value => value !== null).length,
            correct: answers.filter((value, index) => value === questions[index].answer).length
        };
    }
    function render() {
        const question = questions[current];
        const answered = answers[current] !== null;
        const totals = score();
        const completed = totals.answered === questions.length;
        closeInfo();
        byId('quiz-counter').textContent = 'Imagen ' + String(current + 1).padStart(2, '0') + ' de 05';
        byId('quiz-image-error').hidden = true;
        photo.src = question.image;
        photo.alt = 'Imagen ' + (current + 1) + ' del desafío';
        byId('quiz-question').hidden = answered;
        byId('quiz-answer-badge').hidden = !answered;
        byId('quiz-answer-value').textContent = answered ? (answers[current] === 'real' ? 'REAL' : 'IA') : '';
        byId('quiz-panel-label').textContent = answered ? 'RESULTADO DE ESTA IMAGEN' : 'OBSERVÁ LA IMAGEN';
        document.querySelector('.quiz-choices').hidden = answered;
        document.querySelectorAll('.quiz-progress li').forEach((step, index) => {
            step.classList.toggle('is-answered', answers[index] !== null);
            if (index === current) step.setAttribute('aria-current', 'step');
            else step.removeAttribute('aria-current');
            step.setAttribute('aria-label', 'Imagen ' + (index + 1) + (index === current ? ', actual' : '') + (answers[index] !== null ? ', respondida' : ', sin responder'));
        });
        byId('quiz-feedback').hidden = !answered;
        infoButton.hidden = !answered;
        document.querySelectorAll('[data-answer]').forEach(button => {
            const selected = answers[current] === button.dataset.answer;
            button.disabled = answered;
            button.classList.toggle('is-selected', selected);
            button.setAttribute('aria-pressed', String(selected));
        });
        previous.disabled = current === 0;
        next.hidden = current === questions.length - 1;
        next.disabled = !answered || next.hidden;
        byId('quiz-score').textContent = totals.correct + ' de ' + totals.answered;
        byId('quiz-score').setAttribute('aria-label', totals.correct + ' respuestas correctas de ' + totals.answered + ' imágenes respondidas');
        byId('quiz-finished-note').hidden = !completed;
        if (answered) {
            const correct = answers[current] === question.answer;
            byId('quiz-feedback').classList.toggle('is-incorrect', !correct);
            byId('feedback-title').textContent = correct ? 'Respuesta correcta' : 'Respuesta incorrecta';
            const verdictAccent = document.createElement('span');
            verdictAccent.className = 'quiz-verdict-accent';
            verdictAccent.textContent = question.answer === 'real' ? 'real.' : 'IA.';
            byId('feedback-description').replaceChildren(
                document.createTextNode(question.answer === 'real' ? 'Esta fotografía es ' : 'La imagen fue generada con '),
                verdictAccent
            );
            byId('feedback-symbol').setAttribute('d', correct ? 'M8 16l6 6L25 10' : 'M10 10l12 12M22 10L10 22');
        }
        byId('info-title').textContent = question.title;
        byId('info-where').textContent = question.where;
        byId('info-observe').textContent = question.observe;
        byId('info-why').textContent = question.why;
        byId('info-why-title').textContent = question.answer === 'real' ? 'Por qué es real' : 'Por qué es IA';
        info.classList.toggle('has-detail', Boolean(question.detail));
        byId('quiz-detail').hidden = !question.detail;
        if (question.detail) {
            // Loaded only when the player opens Más info, after answering.
            detailPhoto.removeAttribute('src');
            detailPhoto.alt = question.detailAlt;
            byId('quiz-detail-caption').textContent = question.detailCaption;
        } else {
            detailPhoto.removeAttribute('src');
            detailPhoto.alt = '';
            byId('quiz-detail-caption').textContent = '';
        }
    }
    function focusRound() {
        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        byId('juego').scrollIntoView({ block: 'start', behavior: reduceMotion ? 'instant' : 'smooth' });
        const target = answers[current] === null ? document.querySelector('[data-answer="real"]') : infoButton;
        target.focus({ preventScroll: true });
    }
    document.querySelectorAll('[data-answer]').forEach(button => {
        button.addEventListener('click', () => {
            if (answers[current] !== null) return;
            answers[current] = button.dataset.answer;
            render();
            infoButton.focus({ preventScroll: true });
        });
    });
    infoButton.addEventListener('click', () => {
        if (answers[current] === null) return;
        const open = info.hidden;
        info.hidden = !open;
        infoButton.setAttribute('aria-expanded', String(open));
        if (open) {
            if (questions[current].detail) detailPhoto.src = questions[current].detail;
            const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            const viewportBottom = window.innerHeight;
            const mobile = window.matchMedia('(max-width: 800px)').matches;
            let previewBottom;
            if (mobile) {
                const heading = byId('info-title');
                const lineHeight = parseFloat(window.getComputedStyle(heading).lineHeight);
                previewBottom = heading.getBoundingClientRect().top + lineHeight;
            } else {
                const paragraph = byId('info-where');
                const bounds = paragraph.getBoundingClientRect();
                const lineHeight = parseFloat(window.getComputedStyle(paragraph).lineHeight);
                previewBottom = bounds.top + Math.min(bounds.height, lineHeight * 2) + 12;
            }
            const distance = Math.max(0, previewBottom - viewportBottom);
            if (distance > 0) {
                window.scrollBy({ top: distance, behavior: reduceMotion ? 'instant' : 'smooth' });
            }
        }
    });
    previous.addEventListener('click', () => {
        if (current === 0) return;
        current--;
        render();
        focusRound();
    });
    next.addEventListener('click', () => {
        if (answers[current] === null || current === questions.length - 1) return;
        current++;
        render();
        focusRound();
    });
    restart.addEventListener('click', () => {
        answers.fill(null);
        current = 0;
        render();
        focusRound();
    });
    document.querySelector('.quiz-start').addEventListener('click', event => {
        event.preventDefault();
        byId('juego').hidden = false;
        event.currentTarget.setAttribute('aria-expanded', 'true');
        event.currentTarget.hidden = true;
        window.history.replaceState(null, '', '#juego');
        focusRound();
    });
    photo.addEventListener('error', () => { byId('quiz-image-error').hidden = false; });
    photo.addEventListener('load', () => { byId('quiz-image-error').hidden = true; });
    render();
})();
