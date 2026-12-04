const menuButton = document.getElementById("menuButton");
const menu = document.getElementById("menu");
const themeButton = document.getElementById("themeButton");

if (menuButton && menu) {
    menuButton.addEventListener("click", function () {
        menu.classList.toggle("open");
    });
}

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}

function updateThemeButton() {
    if (!themeButton) return;
    themeButton.textContent = document.body.classList.contains("dark")
        ? "Светлая тема"
        : "Тёмная тема";
}

updateThemeButton();

if (themeButton) {
    themeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark");

        if (document.body.classList.contains("dark")) {
            localStorage.setItem("theme", "dark");
        } else {
            localStorage.setItem("theme", "light");
        }

        updateThemeButton();
    });
}

const form = document.getElementById("feedbackForm");

if (form) {
    const username = document.getElementById("username");
    const email = document.getElementById("email");
    const topic = document.getElementById("topic");
    const message = document.getElementById("message");
    const agreement = document.getElementById("agreement");
    const charCount = document.getElementById("charCount");
    const counter = document.querySelector(".counter");
    const result = document.getElementById("result");

    function showError(input, errorId, text) {
        input.classList.add("invalid");
        input.classList.remove("valid");
        document.getElementById(errorId).textContent = text;
    }

    function clearError(input, errorId) {
        input.classList.remove("invalid");
        input.classList.add("valid");
        document.getElementById(errorId).textContent = "";
    }

    function validateName() {
        if (username.value.trim().length < 2) {
            showError(username, "nameError", "Введите имя (минимум 2 символа)");
            return false;
        }
        clearError(username, "nameError");
        return true;
    }

    function validateEmail() {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!pattern.test(email.value.trim())) {
            showError(email, "emailError", "Введите корректный email");
            return false;
        }
        clearError(email, "emailError");
        return true;
    }

    function validateTopic() {
        if (topic.value === "") {
            showError(topic, "topicError", "Выберите тему обращения");
            return false;
        }
        clearError(topic, "topicError");
        return true;
    }

    function validateMessage() {
        const text = message.value.trim();
        if (text.length < 20) {
            showError(message, "messageError", "Сообщение должно содержать минимум 20 символов");
            return false;
        }
        if (text.length > 500) {
            showError(message, "messageError", "Сообщение не должно превышать 500 символов");
            return false;
        }
        clearError(message, "messageError");
        return true;
    }

    function validateAgreement() {
        const error = document.getElementById("agreementError");
        if (!agreement.checked) {
            error.textContent = "Необходимо согласие на обработку данных";
            return false;
        }
        error.textContent = "";
        return true;
    }

    message.addEventListener("input", function () {
        charCount.textContent = message.value.length;
        counter.classList.toggle("warning", message.value.length > 450);
        validateMessage();
    });

    username.addEventListener("input", validateName);
    email.addEventListener("input", validateEmail);
    topic.addEventListener("change", validateTopic);
    agreement.addEventListener("change", validateAgreement);

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameOk = validateName();
        const emailOk = validateEmail();
        const topicOk = validateTopic();
        const messageOk = validateMessage();
        const agreementOk = validateAgreement();

        if (nameOk && emailOk && topicOk && messageOk && agreementOk) {
            result.className = "result success";
            result.textContent = "Спасибо, " + username.value.trim() + "! Ваше обращение принято.";

            form.reset();
            charCount.textContent = "0";
            counter.classList.remove("warning");
            username.classList.remove("valid");
            email.classList.remove("valid");
            topic.classList.remove("valid");
            message.classList.remove("valid");
        }
    });
}
