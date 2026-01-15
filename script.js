// Задание 1: Имя и возраст (Интерполяция)
const firstName = "Султан";
const lastName = "Амангельдиев";
const age = 30;
console.log(`Меня зовут ${firstName} ${lastName}, и мне ${age} лет`);

// Задание 2: Город (Конкатенация)
const city = "Астана";
console.log("Я родом из города " + city);

// Задание 3: Проверка пароля (Boolean)
let password = "myPassword";
let hasAccess = password !== "";
console.log("Пароль:", password);
console.log("Доступ разрешен:", hasAccess);

// Задание 4: Преобразование в строку
let isMember = false;
let memberString = isMember.toString();
console.log("Значение:", memberString, "| Тип данных:", typeof memberString);

// Задание 5: Логическое значение корзины
let cartItems = 0;
let isCartNotEmpty = Boolean(cartItems);
console.log("Корзина не пуста:", isCartNotEmpty);
// Число 0 в JavaScript при приведении к логическому типу всегда дает false.
// Все остальные числа (кроме NaN) дают true. Поэтому 0 означает "пустая корзина".

// Задание 6: Округление числа
let averageScore = 89.75695;
averageScore = Number(averageScore.toFixed(1));
console.log("Округленный балл:", averageScore);

// Задание 7: Работа со строками
let greetingMessage = "      Приветствуем вас в мире программирования!        ";

// 1. Удаление пробелов
greetingMessage = greetingMessage.trim();
console.log("Без пробелов:", greetingMessage);

// 2. Верхний регистр
let upperMessage = greetingMessage.toUpperCase();
console.log("В верхнем регистре:", upperMessage);

// 3. Проверка на вхождение слова
let containsWord = greetingMessage.includes("программирования");
console.log("Содержит слово 'программирования':", containsWord);

// Задание 8: Проверка возраста (prompt)
let userAge = prompt("Введите ваш возраст:");

if (userAge === null || userAge.trim() === "") {
  console.log("Ошибка: необходимо ввести данные");
} else {
  userAge = Number(userAge);
  if (isNaN(userAge)) {
    console.log("Предупреждение: недопустимый формат (введите число)");
  } else if (userAge < 18) {
    console.log("Доступ ограничен");
  } else {
    console.log("Приветствуем!");
  }
}

// Задание 9: Игра "Угадай число"
const secretNumbers = 4;
let userGuess = prompt("Угадайте число от 1 до 10:");

if (userGuess !== null) {
  userGuess = Number(userGuess);
  if (userGuess === secretNumbers) {
    console.log("Поздравляем! Вы угадали!");
  } else if (userGuess > secretNumbers) {
    console.log("Число слишком велико");
  } else {
    console.log("Число слишком мало");
  }
}

// Задание 10: Выбор напитка
let timeOfDay = prompt("Введите время суток (утро, день, вечер):");

if (
  timeOfDay === null ||
  timeOfDay.trim() === "" ||
  typeof timeOfDay !== "string"
) {
  alert("Ошибка: некорректные данные или ввод отменен");
} else {
  timeOfDay = timeOfDay.toLowerCase().trim();
  let drink;

  if (timeOfDay === "утро") {
    drink = "кофе";
  } else if (timeOfDay === "день") {
    drink = "чай";
  } else if (timeOfDay === "вечер") {
    drink = "горячий шоколад";
  } else {
    drink = "неизвестный напиток (введите утро, день или вечер)";
  }

  alert(`Рекомендуем: ${drink}`);
}
