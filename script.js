const output = document.getElementById('output');
const input = document.getElementById('input');
const loadingBar = document.getElementById('loading-bar');

let username = '';
let tasksCompleted = 0;
let isSystemBroken = false;
let currentQuestionIndex = 0; // Текущий вопрос

// Варианты похвалы
const praiseMessages = [
  'Правильно! Ты супер!',
  'Молодец! Ты умница!',
  'Правильно! Ты красотка!',
  'Правильно! Ты знаешь всё про 8 Марта!',
  'Супер! Ты зачетная!',
  'Точно! Ты чудесная!',
  'Замечательно! Ты шикарная!',
  'Верно! Ты невероятная!',
  'Браво! Ты превосходная!',
  'Отлично! Ты лучшая!',
  'Отлично сработано! Ты сокровище!',
  'Верно! Ты волшебная!',
  'Ты права! Ты сногсшибательная!',
  'Идеально! Ты прекрасна!',
  'Великолепно! Ты гениальная!'
];

// Вопросы про 8 марта
const march8Questions = [
  {
    question: 'Какого числа отмечается Международный женский день?',
    options: ['1 марта', '8 марта', '23 февраля', '1 апреля'],
    correct: '8 марта'
  },
  {
    question: 'В каком году впервые отметили 8 Марта?',
    options: ['1900', '1910', '1917', '1945'],
    correct: '1910'
  },
  {
    question: 'Кто предложил учредить международный женский день?',
    options: ['Фаина Раневская', 'Ольга Бузова', 'Филипп Киркоров', 'Клара Цеткин'],
    correct: 'Клара Цеткин'
  },
  {
    question: 'Международный женский день появился благодаря борьбе за',
    options: ['Избирательные права', 'Водительские права', 'Право спать до обеда', 'Право иметь кошку дома'],
    correct: 'Избирательные права'
  },
  {
    question: 'Как называют женщин в поздравлениях на 8 Марта?',
    options: ['Милые', 'Любимые', 'Прекрасные', 'Все варианты верны'],
    correct: 'Все варианты верны'
  },
  {
    question: 'Какой цветок традиционно дарят на 8 Марта?',
    options: ['Роза', 'Орхидея', 'Гвоздика', 'Тюльпан'],
    correct: 'Тюльпан'
  },
  {
    question: 'Что женщина хотела бы получить в подарок на 8 Марта?',
    options: ['Летнюю резину', 'Набор инструментов', 'Бриллианты', 'Гору немытой посуды'],
    correct: 'Бриллианты'
  },
  {
    question: 'Что изобрела женщина?',
    options: ['Стиральная машина', 'Посудомоечная машина', 'Машина времени', 'Губозакаточная машина'],
    correct: 'Посудомоечная машина'
  },
  {
    question: 'Какой предмет удостоверяет красоту женщины',
    options: ['Штамп в паспорте', 'Блюдечко с голубой каемочкой', 'Зеркало', 'Удостоверение майора полиции'],
    correct: 'Зеркало'
  },
  {
    question: 'Какой глагол не подходит женщине?',
    options: ['Молчать', 'Пилить', 'Выносить', 'Доставать'],
    correct: 'Молчать'
  },
  {
    question: 'Что по слухам и сплетням женщины не умеют хранить?',
    options: ['Верность', 'Дружбу', 'Любовь', 'Секрет'],
    correct: 'Секрет'
  },
  {
    question: 'Сколько времени женщина способна хранить чужую тайну согласно научным исследованиям',
    options: ['24 часа 30 минут', '36 часов 45 минут', '47 часов 15 минут', 'Вечно'],
    correct: '47 часов 15 минут'
  },
  {
    question: 'Какое самое сильное оружие женщин?',
    options: ['Сногсшибательная улыбка', 'Скалка', 'Сковорода', 'Пистолет Макарова'],
    correct: 'Сногсшибательная улыбка'
  },
  {
    question: 'Что можно найти в женской сумочке?',
    options: ['Новые галактики и вселенные', 'Нарнию', 'Все кроме нужного', 'Все перечисленное'],
    correct: 'Все перечисленное'
  },
  {
    question: 'Какое значение праздника 8 Марта в современном мире?',
    options: ['Работа важнее отдыха', 'Женщин нужно любить и беречь', 'Женщина не посудомойка', 'Весна — время уборки'],
    correct: 'Женщин нужно любить и беречь'
  }
];

// Начальное сообщение
printLine('> SYSTEM: ЗАГРУЗКА ВЕСНЫ v1.0');
printLine('> Введите "start" для начала загрузки.');

// Глобальный обработчик ввода
function globalInputHandler(e) {
  if (e.key === 'Enter') {
    const inputValue = input.value.trim();
    input.value = '';

    if (inputValue === 'start' && !username) {
      startLoading();
    } else if (isSystemBroken) {
      handleBrokenSystem(inputValue);
    } else {
      printLine(`> ERROR: Неизвестная команда '${inputValue}'. Введите "start".`);
    }
  }
}

input.addEventListener('keydown', globalInputHandler);

// Запуск загрузки с полосой
function startLoading() {
  printLine('> Запуск загрузки весны...');
  loadingBar.value = 0; // Сбрасываем полосу загрузки


  let percent = 0;
  const loader = setInterval(() => {
    percent += 10;
    loadingBar.value = percent; // Обновляем полосу загрузки
    printLine(`> Загрузка: ${percent}%`);

    if (percent === 80) {
      clearInterval(loader);
      triggerSystemFailure();
    } else if (percent >= 100) {
      clearInterval(loader);
      finishSpringLoading();
    }
  }, 500);
}

// Сбой системы на 80%
function triggerSystemFailure() {
  isSystemBroken = true;
  loadingBar.style.background = 'linear-gradient(90deg, #f00, #600)'; // Меняем цвет полосы на красный
  printLine('');
  printLine('> ⚠ СИСТЕМА КРИТИЧЕСКИ НАРУШЕНА!');
  printLine('> Код ошибки: SPRING FAIL');
  printLine('> Чтобы спасти весну, ответь на несколько вопросов:');
  showNextQuestion();
}

// Показать следующий вопрос
function showNextQuestion() {
  if (currentQuestionIndex < march8Questions.length) {
    const question = march8Questions[currentQuestionIndex];
    printLine('');
    printLine(`> Вопрос ${currentQuestionIndex + 1}: ${question.question}`);

    // Выводим варианты ответов
    question.options.forEach((option, index) => {
      const btn = document.createElement('button');
      btn.textContent = option;
      btn.style.margin = '5px';
      btn.onclick = () => checkAnswer(option);
      output.appendChild(btn);
    });
  } else {
    // Все вопросы пройдены — починка системы
    fixSystem();
  }
}

// Проверка ответа
function checkAnswer(selectedOption) {
  const question = march8Questions[currentQuestionIndex];

  if (selectedOption === question.correct) {
    tasksCompleted++;
    currentQuestionIndex++;

    // Удаляем кнопки ответов
    const buttons = output.querySelectorAll('button');
    buttons.forEach(btn => btn.remove());

    // Берём сообщение похвалы
    const Praise = praiseMessages[currentQuestionIndex - 1];
    printLine(`> ✅ ${Praise}`);
    showNextQuestion();
  } else {
    printLine('> ❌ Попробуй ещё раз');
  }
}

// Обработка ввода в режиме сбоя
function handleBrokenSystem(cmd) {
  // В этом режиме ввод через кнопки, так что эта функция не используется
  // Оставляем для совместимости, но она не будет вызываться
  printLine(`> Используйте кнопки с вариантами ответов.`);
}

// Починка системы
function fixSystem() {
  printLine('');
  printLine('> 🛠 Начинаю восстановление системы...');

  // Восстанавливаем цвет полосы загрузки
  loadingBar.style.background = '';
  loadingBar.value = 80; // Начинаем с 80%

  const repairSteps = [
    'Анализ повреждений...',
    'Восстановление модулей весны...',
    'Синхронизация с сервером цветов...',
    'Загрузка праздничных эффектов...'
  ];

  let step = 0;
  const repair = setInterval(() => {
    if (step < repairSteps.length) {
      printLine(`> ${repairSteps[step]}`);
      step++;
    } else {
      clearInterval(repair);
      // Завершаем загрузку с плавным заполнением до 100%
      const finalLoader = setInterval(() => {
        if (loadingBar.value < 100) {
          loadingBar.value += 5;
          printLine(`> Финальная загрузка: ${loadingBar.value}%`);
        } else {
          clearInterval(finalLoader);
          finishSpringLoading();
        }
      }, 300);
    }
  }, 800);
}

// Финальная загрузка весны
function finishSpringLoading() {
  printLine('');
  printLine('> 🎉 ВЕСНА УСПЕШНО ЗАГРУЖЕНА!');
  printLine('> Открываю праздничный модуль...');

  setTimeout(() => {
    showSpringCelebration();
  }, 1000);
}

// Праздничное поздравление с букетом
function showSpringCelebration() {
  printLine('');
  printLine('=====================================');
  printLine('       🌸 ПРАЗДНИК ВЕСНЫ 🌸');
  printLine('=====================================');
  printLine('Поздравляю с 8 марта!');
  printLine('Пусть эта весна принесёт:');
  printLine('• Радость новых открытий');
  printLine('• Тепло близких людей');
  printLine('• Красоту каждого момента');
  printLine('');

  // Букет цветов
  const bouquet = document.createElement('div');
  bouquet.style.textAlign = 'center';
  bouquet.style.fontSize = '30px';
  bouquet.innerHTML = '🌷🌼🌹🌻🌸';
  output.appendChild(bouquet);

  printLine('');
  printLine('Твой профессионализм, креативность');
  printLine('и умение находить нестандартные решения');
  printLine('каждый день вдохновляют всех вокруг.');
  printLine('Желаю тебе:');
  printLine('• карьерных высот без перегрузок,');
  printLine('• личных побед без компромиссов,');
  printLine('• энергии для новых идей,');
  printLine('• и времени на то, что дарит радость.');
  printLine('Пусть всё запускается с первого раза!');
  printLine('=====================================');

  input.disabled = true; // Отключаем ввод после финала
}

// Вспомогательная функция вывода
function printLine(text) {
  const line = document.createElement('div');
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}
