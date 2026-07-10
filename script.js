document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeText = document.getElementById('theme-text');
    const surveyForm = document.getElementById('survey-form');
    const messageDiv = document.getElementById('message');

    // 1. Cargar Modo Oscuro / Claro desde localStorage
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        themeToggle.checked = true;
        themeText.textContent = 'Modo Oscuro';
    }

    // Escuchar cambios en el checkbox del tema
    themeToggle.addEventListener('change', (e) => {
        if (e.target.checked) {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeText.textContent = 'Modo Oscuro';
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
            themeText.textContent = 'Modo Claro';
        }
    });

    // 2. Cargar respuestas previas de la encuesta si existen
    const savedResponses = JSON.parse(localStorage.getItem('surveyResponses'));
    if (savedResponses) {
        Object.keys(savedResponses).forEach(key => {
            const radioButton = document.querySelector(`input[name="${key}"][value="${savedResponses[key]}"]`);
            if (radioButton) {
                radioButton.checked = true;
            }
        });
    }

    // 3. Guardar respuestas en localStorage al enviar el formulario
    surveyForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Evita que la página se recargue

        const formData = new FormData(surveyForm);
        const responses = {};

        formData.forEach((value, key) => {
            responses[key] = value;
        });

        localStorage.setItem('surveyResponses', JSON.stringify(responses));
        
        // Mostrar mensaje de éxito
        messageDiv.classList.remove('hidden');
        setTimeout(() => {
            messageDiv.classList.add('hidden');
        }, 3000);
    });
});
