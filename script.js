const developer = {
    name: "Карина",
    position: "Frontend Developer",
    age: 18,
    projectCount: 2,
    monthsLearning: 5,
    isAvailable: true,
    contacts: {
        email: "student@example.com",
        phone: "+996 555 000 000",
        city: "Бишкек"
    }
};
console.log(developer.name, developer.projectCount, typeof developer.isAvailable);
console.log(developer.contacts.email, developer.contacts.city);

// 4. Изменение свойств
console.log(developer.position);
developer.position = "JavaScript Developer";
developer.projectCount = 3;
developer["monthsLearning"] = 6;
console.log(developer.position, developer.projectCount, developer.monthsLearning);

// 5. Новые свойства
developer.status = "Учусь и работаю";
developer.contacts["telegram"] = "@student_demo";
console.log(developer.status, developer.contacts.telegram);

// 6. Оператор in
console.log("name" in developer, "portfolioUrl" in developer, "email" in developer.contacts);
developer.middleName = undefined;
console.log("middleName" in developer, developer.middleName === undefined);

// 7. delete и null
developer.tempNote = "Временная запись";
delete developer.tempNote;
console.log("tempNote" in developer, developer.tempNote);
developer.contacts.telegram = null;
console.log("telegram" in developer.contacts);

// 8. Вывод на страницу
document.querySelector("#developer-name").textContent = developer.name;
document.querySelector("#developer-position").textContent = developer.position;
document.querySelector("#developer-city").textContent = developer.contacts.city;
document.querySelector("#developer-email").textContent = developer.contacts.email;

// 9. Статистика
document.querySelector("#stat-projects").textContent = developer.projectCount;
document.querySelector("#stat-experience").textContent = developer.monthsLearning;


// ===== ЛР №9. Массивы и циклы =====
// 2. Массив навыков
developer.skills = ["HTML", "CSS", "JavaScript", "Git", "Figma"];
console.log(developer.skills);

// 3. Индексы
console.log(developer.skills[0], developer.skills[2], developer.skills[developer.skills.length - 1]);

// 4. Замена элемента
const oldSkill = developer.skills[2];
developer.skills[2] = "TypeScript";
console.log(oldSkill, developer.skills[2]);
developer.skills[2] = "JavaScript";

// 5. length
const skillsCount = document.querySelector("#skills-count");
skillsCount.textContent = developer.skills.length;

// 6. push
console.log(developer.skills.push("React"), developer.skills[developer.skills.length - 1]);

// 7. pop
const removedSkill = developer.skills.pop();
console.log(removedSkill);
skillsCount.textContent = developer.skills.length;

// 8. for
for (let i = 0; i < developer.skills.length; i++) {
    console.log(i, developer.skills[i]);
}

// 9. while и for...of
let n = 0;
while (n < developer.skills.length) {
    console.log(developer.skills[n]);
    n++;
}
for (const skill of developer.skills) {
    console.log(skill);
}

// 10. Навыки в DOM
const skillsList = document.querySelector("#skills-list");
for (let i = 0; i < developer.skills.length; i++) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = developer.skills[i];
    skillsList.appendChild(span);
}
document.querySelector("#stat-skills").textContent = developer.skills.length;

// 11. Массив услуг
developer.services = [
    {icon: "◈", title: "Лендинги", description: "Современные одностраничные сайты с понятной структурой.", formValue: "landing"},
    {icon: "▦", title: "Адаптивная вёрстка", description: "Аккуратные интерфейсы для телефона, планшета и компьютера.", formValue: "responsive"},
    {icon: "⌘", title: "Интерактивность", description: "Кнопки, формы и динамические элементы на JavaScript.", formValue: "interactive"}
];
console.log(developer.services[0].title, developer.services.length);

// 14. Четвёртая услуга (до цикла)
developer.services.push({icon: "⚙", title: "Веб-приложения", description: "Разработка интерактивных веб-приложений.", formValue: "web-apps"});

// 13. Карточки циклом
const servicesList = document.querySelector("#services-list");
for (let i = 0; i < developer.services.length; i++) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = developer.services[i].icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(i + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = developer.services[i].title;

    const description = document.createElement("p");
    description.textContent = developer.services[i].description;

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(arrow);
    servicesList.appendChild(card);
}


// ===== ЛР №10. Функции =====
// 1. Function Declaration
function sayHello() {
    console.log("Привет, Growing Landing!");
}
sayHello();
sayHello();

// 2. Параметр и аргумент
function greet(name) {
    console.log("Привет, " + name);
}
greet("Айбек");
greet("Алина");

// 3. Несколько параметров
function calculateTotal(price, quantity) {
    return price * quantity;
}
const total = calculateTotal(500, 3);
console.log(total);

// 4. return
function calculateDiscount(price, percent) {
    return price - price * percent / 100;
}
const finalPrice = calculateDiscount(1000, 15);
console.log(finalPrice);

// 5. console.log и return
function printNumber() {
    console.log(10);
}
function returnNumber() {
    return 10;
}
const a = printNumber();
const b = returnNumber();
console.log(a, b);

// 6. Область видимости
function getDeveloperInfo() {
    const info = "Разработчик: " + developer.name;
    return info;
}
console.log(getDeveloperInfo());
// console.log(info); // ReferenceError

// 7. Function Expression
const getProjectCount = function () {
    return developer.projectCount;
};
console.log(getProjectCount());

// 8. Arrow Function
const getExperience = () => developer.monthsLearning;
console.log(getExperience());

// 9. Три способа
function first() {
    return "JavaScript";
}
const second = function () {
    return "JavaScript";
};
const third = () => "JavaScript";
console.log(first(), second(), third());
// Declaration поднимается (hoisting), а const-функции до объявления недоступны.

// 10. Массив как аргумент
function showSkills(skills) {
    for (let i = 0; i < skills.length; i++) {
        console.log(skills[i]);
    }
}
showSkills(developer.skills);

// 11. Один бейдж
function createSkillTag(skill) {
    const span = document.createElement("span");
    span.classList.add("skill");
    span.textContent = skill;
    return span;
}

// 12. Вывод навыков
function renderSkills(skills) {
    const list = document.querySelector("#skills-list");
    list.replaceChildren();
    for (let i = 0; i < skills.length; i++) {
        list.appendChild(createSkillTag(skills[i]));
    }
}

// 13. Одна карточка
function createServiceCard(service, index) {
    const card = document.createElement("article");
    card.classList.add("service-card");

    const icon = document.createElement("span");
    icon.classList.add("service-icon");
    icon.textContent = service.icon;

    const number = document.createElement("span");
    number.classList.add("card-number");
    number.textContent = String(index + 1).padStart(2, "0");

    const title = document.createElement("h3");
    title.textContent = service.title;

    const description = document.createElement("p");
    description.textContent = service.description;

    const orderButton = document.createElement("button");
    orderButton.type = "button";
    orderButton.classList.add("service-order");
    orderButton.dataset.service = service.formValue;
    orderButton.textContent = "Заказать";

    const arrow = document.createElement("span");
    arrow.classList.add("card-arrow");
    arrow.textContent = "↗";

    card.appendChild(icon);
    card.appendChild(number);
    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(orderButton);
    card.appendChild(arrow);
    return card;
}

// 14. Вывод карточек
function renderServices(services) {
    const list = document.querySelector("#services-list");
    list.replaceChildren();
    for (let i = 0; i < services.length; i++) {
        list.appendChild(createServiceCard(services[i], i));
    }
}

// 15. Проверка (четвёртая услуга уже добавлена в ЛР №9, повторный push не нужен)
if (developer.services.length === 3) {
    developer.services.push({icon: "⚙", title: "Веб-приложения", description: "Разработка интерактивных веб-приложений."});
}
renderSkills(developer.skills);
renderServices(developer.services);

developer.services[0].title = "Лендинги под ключ";
renderServices(developer.services);


// ===== ЛР №11. События и интерактивность =====

// 2-5. Тема: находим кнопку, ставим click, переключаем класс dark
const themeBtn = document.querySelector(".theme-toggle");
console.log(themeBtn);

themeBtn.addEventListener("click", (event) => {
    console.log(event.type, event.target);
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");
    themeBtn.textContent = isDark ? "☀" : "☾";
    themeBtn.setAttribute("aria-label", isDark ? "Включить светлую тему" : "Включить тёмную тему");
    themeBtn.setAttribute("aria-pressed", String(isDark));
});

// 6-10. FAQ-аккордеон
const faqButtons = document.querySelectorAll(".faq-question");
console.log(faqButtons.length);   // 3

for (const button of faqButtons) {
    button.addEventListener("click", () => {
        const item = button.closest(".faq-item");
        const wasOpen = item.classList.contains("active");

        // закрываем все вопросы
        for (const other of faqButtons) {
            other.closest(".faq-item").classList.remove("active");
            other.setAttribute("aria-expanded", "false");
            other.querySelector("span").textContent = "＋";
        }

        // если этот был закрыт — открываем (если был открыт, он так и остаётся закрытым)
        if (!wasOpen) {
            item.classList.add("active");
            button.setAttribute("aria-expanded", "true");
            button.querySelector("span").textContent = "−";
        }
    });
}

// 11. Массив отзывов (учебные, вымышленные)
const reviews = [
    {text: "Аккуратный адаптивный сайт и приятный интерфейс. Отличная учебная работа!", author: "Алина М.", rating: 5},
    {text: "Код читается легко, а карточки и навыки красиво собираются из JavaScript.", author: "Бакыт К.", rating: 4},
    {text: "Хороший проект для начала: чистая вёрстка и понятная структура.", author: "Айдай С.", rating: 5}
];
let currentIndex = 0;

// 12. Показ одного отзыва
function renderSlide() {
    const review = reviews[currentIndex];

    document.querySelector("#review-text").textContent = "«" + review.text + "»";
    document.querySelector("#review-author").textContent = review.author;
    document.querySelector("#review-avatar").textContent = review.author[0];
    document.querySelector("#review-stars").textContent = "★".repeat(review.rating) + "☆".repeat(5 - review.rating);
    document.querySelector("#review-counter").textContent =
        String(currentIndex + 1).padStart(2, "0") + " / " + String(reviews.length).padStart(2, "0");
}

// 13. Вперёд по кругу
function nextSlide() {
    currentIndex = (currentIndex + 1) % reviews.length;
    renderSlide();
}

// 14. Назад по кругу
function prevSlide() {
    currentIndex = (currentIndex - 1 + reviews.length) % reviews.length;
    renderSlide();
}

// 15. Кнопки слайдера и первый показ
document.querySelector("#prev-review").addEventListener("click", prevSlide);
document.querySelector("#next-review").addEventListener("click", nextSlide);
renderSlide();


// ===== ЛР №12. Методы массивов и динамическое портфолио =====

// 1. Массив проектов (12 объектов: по 4 лендинга, магазина и приложения)
const projects = [
    {id: 1, title: "Creative Studio", description: "Сайт творческой студии.", category: "landing", technologies: ["HTML", "CSS"], rating: 5, year: 2024, image: "images/project-01.svg"},
    {id: 2, title: "Digital Space", description: "Лендинг для IT-агентства.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2025, image: "images/project-02.svg"},
    {id: 3, title: "Coffee Landing", description: "Страница кофейни с меню.", category: "landing", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/project-03.svg"},
    {id: 4, title: "Fitness Promo", description: "Промо-страница фитнес-клуба.", category: "landing", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2026, image: "images/project-04.svg"},
    {id: 5, title: "Sneaker Shop", description: "Магазин кроссовок с каталогом.", category: "shop", technologies: ["HTML", "CSS", "JavaScript"], rating: 5, year: 2025, image: "images/project-05.svg"},
    {id: 6, title: "Book Store", description: "Интернет-магазин книг.", category: "shop", technologies: ["HTML", "CSS", "React"], rating: 4, year: 2024, image: "images/project-06.svg"},
    {id: 7, title: "Flower Shop", description: "Магазин цветов с корзиной.", category: "shop", technologies: ["HTML", "CSS"], rating: 3, year: 2023, image: "images/project-07.svg"},
    {id: 8, title: "Tech Market", description: "Каталог электроники.", category: "shop", technologies: ["HTML", "JavaScript"], rating: 4, year: 2026, image: "images/project-08.svg"},
    {id: 9, title: "Todo App", description: "Список задач с сохранением.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 4, year: 2024, image: "images/project-09.svg"},
    {id: 10, title: "Weather App", description: "Приложение прогноза погоды.", category: "app", technologies: ["JavaScript", "React"], rating: 5, year: 2026, image: "images/project-10.svg"},
    {id: 11, title: "Budget Tracker", description: "Учёт доходов и расходов.", category: "app", technologies: ["HTML", "JavaScript", "React"], rating: 5, year: 2025, image: "images/project-11.svg"},
    {id: 12, title: "Quiz App", description: "Викторина с подсчётом очков.", category: "app", technologies: ["HTML", "CSS", "JavaScript"], rating: 3, year: 2023, image: "images/project-12.svg"}
];
console.log(projects.length);   // 12

// 4. Названия проектов (map создаёт новый массив строк)
const projectTitles = projects.map((project) => project.title);
console.log(projectTitles);

// 5. Поиск по id (find вернёт undefined, если ничего не найдено)
const foundProject = projects.find((project) => project.id === 5);
const missingProject = projects.find((project) => project.id === 99);
console.log(foundProject);
console.log(missingProject);   // undefined: у undefined нельзя читать свойства (ошибка)

// 6. Проверка технологии (some возвращает true/false)
console.log(projects.some((project) => project.technologies.includes("React")));   // true
console.log(projects.some((project) => project.technologies.includes("Vue")));     // false

// Элементы страницы
const projectsList = document.querySelector("#projects-list");
const categoryButtons = document.querySelectorAll(".category");
const techSelect = document.querySelector("#tech");
const sortSelect = document.querySelector("#sort");
const countText = document.querySelector("#count");
const emptyState = document.querySelector("#empty-state");
const showMoreButton = document.querySelector("#show-more");
const projectSearch = document.querySelector("#project-search");
const clearSearchButton = document.querySelector("#clear-search");

// 7. Одна карточка проекта
function createProjectCard(project) {
    const card = document.createElement("article");
    card.classList.add("project-card");

    const art = document.createElement("div");
    art.classList.add("project-art");
    const img = document.createElement("img");
    img.src = project.image;
    img.alt = project.title;
    art.appendChild(img);

    const meta = document.createElement("div");
    meta.classList.add("project-meta");
    const info = document.createElement("div");

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.classList.add("project-description");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.classList.add("project-tags");
    project.technologies.forEach((tech) => {
        const tag = document.createElement("span");
        tag.textContent = tech;
        tags.appendChild(tag);
    });

    const rating = document.createElement("p");
    rating.classList.add("project-info");
    rating.textContent = "★".repeat(project.rating) + "☆".repeat(5 - project.rating) + " · " + project.year;

    info.appendChild(title);
    info.appendChild(description);
    info.appendChild(tags);
    info.appendChild(rating);
    meta.appendChild(info);
    card.appendChild(art);
    card.appendChild(meta);
    return card;
}

// 8. Вывод карточек (первые limit штук)
function renderProjects(list, limit = 4) {
    projectsList.textContent = "";   // очищаем, чтобы карточки не дублировались
    list.slice(0, limit).forEach((project) => {
        projectsList.appendChild(createProjectCard(project));
    });
}

// ЛР №13: поиск по названию, описанию и технологиям
function searchProjects(list, query = "") {
    const normalizedQuery = query.trim().toLowerCase();
    return list.filter((project) =>
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.description.toLowerCase().includes(normalizedQuery) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
}

// 9. Фильтр по категории
function filterProjects(list, category = "all") {
    if (category === "all") {
        return list;
    }
    return list.filter((project) => project.category === category);
}

// 10. Фильтр по технологии
function filterByTechnology(list, technology = "all") {
    if (technology === "all") {
        return list;
    }
    return list.filter((project) => project.technologies.includes(technology));
}

// 11. Сортировка (сначала копия через spread, чтобы не менять исходный массив)
function sortProjects(list, sortBy = "default") {
    const copy = [...list];
    if (sortBy === "name-asc") {
        copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === "name-desc") {
        copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === "rating") {
        copy.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "year") {
        copy.sort((a, b) => b.year - a.year);
    }
    return copy;
}

// 15. Единое состояние
let category = "all";
let technology = "all";
let query = "";
let sortBy = "default";
let limit = 4;

// 12. Счётчик
function updateCounter(count) {
    const shown = Math.min(count, limit);
    countText.textContent = "Найдено: " + count + " из " + projects.length + " · Показано: " + shown;
}

// 14. Пустой результат и кнопка «Показать ещё»
function updateEmptyState(list) {
    emptyState.classList.toggle("hidden", list.length > 0);
    showMoreButton.classList.toggle("hidden", limit >= list.length);
}

// 15. Одна функция обновляет всё: каждый шаг берёт результат предыдущего
function updateProjects() {
    const bySearch = searchProjects(projects, query);
    const byCategory = filterProjects(bySearch, category);
    const byTechnology = filterByTechnology(byCategory, technology);
    const sorted = sortProjects(byTechnology, sortBy);

    renderProjects(sorted, limit);
    updateCounter(sorted.length);
    updateEmptyState(sorted);
}

// 13. «Показать ещё»: лимит +4
function showMore() {
    limit = limit + 4;
    updateProjects();
}

// Поиск обновляет тот же набор результатов, что и фильтры.
projectSearch.addEventListener("input", () => {
    query = projectSearch.value;
    limit = 4;
    updateProjects();
});

clearSearchButton.addEventListener("click", () => {
    projectSearch.value = "";
    query = "";
    limit = 4;
    updateProjects();
    projectSearch.focus();
});

// События (при смене фильтров или сортировки лимит сбрасывается на 4)
categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
        category = button.dataset.category;
        categoryButtons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        limit = 4;
        updateProjects();
    });
});

techSelect.addEventListener("change", () => {
    technology = techSelect.value;
    limit = 4;
    updateProjects();
});

sortSelect.addEventListener("change", () => {
    sortBy = sortSelect.value;
    limit = 4;
    updateProjects();
});

showMoreButton.addEventListener("click", showMore);

updateProjects();   // первый показ


// ===== ЛР №13. Форма, RegExp и маска телефона =====
const contactForm = document.querySelector("#contact-form");
const nameInput = document.querySelector("#contact-name");
const emailInput = document.querySelector("#contact-email");
const phoneInput = document.querySelector("#contact-phone");
const serviceSelect = document.querySelector("#contact-service");
const messageInput = document.querySelector("#contact-message");
const agreementInput = document.querySelector("#contact-agreement");
const messageCount = document.querySelector("#message-count");
const formFeedback = document.querySelector("#form-feedback");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const serviceError = document.querySelector("#service-error");
const messageError = document.querySelector("#message-error");
const agreementError = document.querySelector("#agreement-error");

const nameRe = /^[\p{L}]+(?:[ -][\p{L}]+)*$/u;
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phoneRe = /^\+996\d{9}$/;

function showResult(input, error, message) {
    error.textContent = message;
    input.classList.toggle("invalid", message !== "");
    input.classList.toggle("valid", message === "");
    input.setAttribute("aria-invalid", String(message !== ""));
    return message === "";
}

function validateName() {
    const value = nameInput.value.trim();
    let message = "";
    if (value.length < 2 || value.length > 50) {
        message = "Имя должно содержать от 2 до 50 символов.";
    } else if (!nameRe.test(value)) {
        message = "Введите имя буквами; пробел и дефис допустимы.";
    }
    return showResult(nameInput, nameError, message);
}

function validateEmail() {
    const valid = emailRe.test(emailInput.value.trim());
    return showResult(emailInput, emailError, valid ? "" : "Введите корректный email.");
}

function validatePhone() {
    const normalized = phoneInput.value.trim().replace(/[\s()-]/g, "");
    const valid = phoneRe.test(normalized);
    return showResult(phoneInput, phoneError, valid ? "" : "Введите номер в формате +996 (700) 123-456.");
}

function validateService() {
    const valid = serviceSelect.value !== "";
    return showResult(serviceSelect, serviceError, valid ? "" : "Выберите услугу.");
}

function validateMessage() {
    const length = messageInput.value.trim().length;
    const valid = length >= 10 && length <= 500;
    return showResult(messageInput, messageError, valid ? "" : "Сообщение должно содержать от 10 до 500 символов.");
}

function validateAgreement() {
    const valid = agreementInput.checked;
    return showResult(agreementInput, agreementError, valid ? "" : "Поставьте отметку согласия.");
}

function formatPhone(value) {
    let digits = value.replace(/\D/g, "");
    if (/^\s*\+?996/.test(value)) {
        digits = digits.slice(3);
    }
    digits = digits.slice(0, 9);
    if (!digits) {
        return /^\s*\+996/.test(value) ? "+996" : "";
    }
    let formatted = "+996 (" + digits.slice(0, 3);
    if (digits.length > 3) {
        formatted += ") " + digits.slice(3, 6);
    }
    if (digits.length > 6) {
        formatted += "-" + digits.slice(6, 9);
    }
    return formatted;
}

phoneInput.addEventListener("input", () => {
    phoneInput.value = formatPhone(phoneInput.value);
    validatePhone();
});

phoneInput.addEventListener("keydown", (event) => {
    const position = phoneInput.selectionStart;
    if (event.key !== "Backspace" || position !== phoneInput.selectionEnd || position < 6 || !/[ ()-]/.test(phoneInput.value[position - 1])) {
        return;
    }
    event.preventDefault();
    let target = position - 1;
    while (target >= 6 && !/\d/.test(phoneInput.value[target])) {
        target--;
    }
    if (target >= 6) {
        phoneInput.setRangeText("", target, target + 1, "end");
        phoneInput.dispatchEvent(new Event("input", {bubbles: true}));
    }
});

function updateMessageCount() {
    messageCount.textContent = messageInput.value.length + " / 500";
}

messageInput.addEventListener("input", () => {
    updateMessageCount();
    if (messageInput.value.trim()) {
        validateMessage();
    }
});
nameInput.addEventListener("blur", validateName);
emailInput.addEventListener("blur", validateEmail);
phoneInput.addEventListener("blur", validatePhone);
serviceSelect.addEventListener("change", validateService);
agreementInput.addEventListener("change", validateAgreement);

document.querySelectorAll(".service-order").forEach((button) => {
    button.addEventListener("click", () => {
        serviceSelect.value = button.dataset.service;
        validateService();
        contactForm.scrollIntoView({behavior: "smooth", block: "start"});
        nameInput.focus({preventScroll: true});
    });
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameIsValid = validateName();
    const emailIsValid = validateEmail();
    const phoneIsValid = validatePhone();
    const serviceIsValid = validateService();
    const messageIsValid = validateMessage();
    const agreementIsValid = validateAgreement();
    if (!(nameIsValid && emailIsValid && phoneIsValid && serviceIsValid && messageIsValid && agreementIsValid)) {
        formFeedback.textContent = "Проверьте поля, отмеченные сообщениями об ошибке.";
        formFeedback.classList.remove("success");
        return;
    }

    const formData = Object.fromEntries(new FormData(contactForm));
    console.log("Тестовые данные формы:", formData);
    formFeedback.textContent = "Спасибо, " + formData.name + "! Форма обработана локально; сервер не используется.";
    formFeedback.classList.add("success");
    contactForm.reset();
    [nameInput, emailInput, phoneInput, serviceSelect, messageInput, agreementInput].forEach((input) => {
        input.classList.remove("valid", "invalid");
        input.setAttribute("aria-invalid", "false");
    });
    [nameError, emailError, phoneError, serviceError, messageError, agreementError].forEach((error) => {
        error.textContent = "";
    });
    updateMessageCount();
});

updateMessageCount();
