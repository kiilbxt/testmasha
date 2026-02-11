document.querySelectorAll('a.scroll-link').forEach((anchor) => {
    anchor.addEventListener('click', function (event) {
        event.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

function validateForm() {
    const emailInput = document.querySelector('input[name="email"]');
    const messageInput = document.querySelector('textarea[name="message"]');

    if (!validateEmail(emailInput.value)) {
        alert('Некорректный адрес электронной почты!');
        return false;
    }

    if (messageInput.value.trim().length === 0) {
        alert('Сообщение пустое!');
        return false;
    }

    return true;
}

// Проверка формата E-mail
function validateEmail(email) {
    const re = /\S+@\S+\.\S+/;
    return re.test(email);
}


//это работа Маши