// ======================
// СЧЁТЧИК УЧЕНИКОВ
// ======================
let studentCount = 0;

function addStudent() {
  studentCount += 1;
  document.getElementById("countValue").innerText = studentCount;
}

function removeStudent() {
  studentCount -= 1;
  if (studentCount < 0) studentCount = 0;
  document.getElementById("countValue").innerText = studentCount;
}

// ======================
// ПРОВЕРКА ОЦЕНКИ
// ======================
function checkMark() {
  const mark = document.getElementById("markInput").value;
  if (mark >= 5) {
    document.getElementById("markResult").innerText = "Отлично!";
  } else if (mark >= 4) {
    document.getElementById("markResult").innerText = "Хорошо";
  } else {
    document.getElementById("markResult").innerText = "Нужно учить!";
  }
}

// ======================
// ВЫБОР ПРЕДМЕТА
// ======================
function showSubject(subject) {
  let info = "";
  if (subject === "math") info = "Математика: уроки логики и чисел";
  if (subject === "rus") info = "Русский язык: грамматика и литература";
  if (subject === "it") info = "Информатика: основы программирования";
  document.getElementById("subjectInfo").innerText = info;
}

// ======================
// РЕГИСТРАЦИЯ УЧЕНИКА
// ======================
function registerStudent() {
  const name = document.getElementById("regName").value;
  const klass = document.getElementById("regClass").value;
  const phone = document.getElementById("regPhone").value;

  if (name === "" || klass === "" || phone === "") {
    document.getElementById("regMessage").innerText = "Заполните все поля!";
  } else {
    document.getElementById("regMessage").innerText =
      "Ученик " + name + " записан в " + klass + " класс!";
  }
}

// ======================
// ВЫБОР КЛАССА
// ======================
function selectClass(number) {
  document.getElementById("classInfo").innerText =
    "Выбран " + number + " класс";
}

// ======================
// ОБРАТНАЯ СВЯЗЬ
// ======================
function sendFeedback() {
  const text = document.getElementById("feedbackText").value;
  if (text === "") {
    document.getElementById("feedbackResult").innerText = "Введите текст";
  } else {
    document.getElementById("feedbackResult").innerText = "Спасибо за отзыв!";
  }
}

setInterval(function () {
  console.log("Школа №10 онлайн");
}, 5000);

setInterval(function () {
  test1();
  test2();
  test3();
  test4();
  test5();
}, 7000);

// ======================
// ПРОСТЫЕ ОБРАБОТЧИКИ
// ======================
document.getElementById("header").onclick = function () {
  alert("Добро пожаловать в Школу №10!");
};

document.getElementById("aboutSchool").onclick = function () {
  alert("Нажата информация о школе");
};

// ======================
// ПРОСТЫЕ СКРОЛЛ-ФУНКЦИИ
// ======================
window.onscroll = function () {
  const y = window.scrollY;
  if (y > 100) {
    console.log("Вы прокрутили страницу вниз: " + y + "px");
  }
};

// ======================
// ПРОСТАЯ АННИМАЦИЯ ДЛЯ БЛОКОВ
// ======================
const blocks = document.getElementsByTagName("div");
for (let i = 0; i < blocks.length; i++) {
  blocks[i].onclick = function () {
    blocks[i].style.backgroundColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16);
  };
}

// ======================
// ПРОСТЫЕ УСЛОВИЯ
// ======================
let score = 0;

function addScore() {
  score += 1;
  if (score > 10) alert("Вы набрали 10 очков!");
}

function resetScore() {
  score = 0;
  console.log("Очки сброшены");
}

// ======================
// ПРОСТАЯ ПРИМЕРНАЯ ЛОГИКА
// ======================
let counter = 0;

function countUp() {
  counter += 1;
  console.log("Счётчик: " + counter);
}

function countDown() {
  counter -= 1;
  console.log("Счётчик: " + counter);
}
function showLanguage(lang) {
  let info = "";
  if (lang === "english")
    info = "Английский язык: грамматика, разговорная практика и литература";
  if (lang === "german")
    info = "Немецкий язык: основы языка, чтение и говорение";
  if (lang === "french")
    info = "Французский язык: грамматика, чтение и культура";
  if (lang === "chinese")
    info = "Китайский язык: базовые иероглифы и разговорная практика";
  document.getElementById("languageInfo").innerText = info;
}
// ======================
// МНОГОЯЗЫЧИЕ
// ======================
let currentLang = "uz"; // начальный язык

const texts = {
  uz: {
    header: "10-Maktab rasmiy sayti",
    aboutSchool: "10-maktab zamonaviy ta'lim muassasasi.",
    director: "Direktor: Ivanov Ivan Ivanovich",
    math: "Matematika: mantiq va raqamlar darsi",
    english: "Ingliz tili: grammatika va muloqot",
    languageInfo: "Tilni tanlang",
  },
  ru: {
    header: "Официальный сайт Школы №10",
    aboutSchool: "Школа №10 — это современное образовательное учреждение.",
    director: "Директор: Иванов Иван Иванович",
    math: "Математика: уроки логики и чисел",
    english: "Английский язык: грамматика и разговорная практика",
    languageInfo: "Выберите язык",
  },
  en: {
    header: "Official website of School #10",
    aboutSchool: "School #10 is a modern educational institution.",
    director: "Director: Ivanov Ivan Ivanovich",
    math: "Math: logic and numbers lessons",
    english: "English: grammar and speaking practice",
    languageInfo: "Choose a language",
  },
};
function changeLang() {
  if (currentLang === "uz") currentLang = "ru";
  else if (currentLang === "ru") currentLang = "en";
  else currentLang = "uz";

  // Обновляем текст на странице
  document.querySelector("#header h1").innerText = texts[currentLang].header;
  document.querySelector("#aboutSchool p").innerText =
    texts[currentLang].aboutSchool;
  document.querySelector("#administration .adminBlock h3").innerText =
    texts[currentLang].director;
  document.getElementById("subjectInfo").innerText = texts[currentLang].math;
  document.getElementById("languageInfo").innerText =
    texts[currentLang].languageInfo;

  // Показываем текущий язык
  document.getElementById("currentLang").innerText = currentLang.toUpperCase();
}
