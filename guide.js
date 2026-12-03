const crossFormula = "F R U R' U' F'";
const turnCorner = "R' D' R D";
const twistExample = [turnCorner, turnCorner, "U", turnCorner, turnCorner, turnCorner, turnCorner, "U'"].join(" ");

const steps = [
  {
    name: "Белый крест",
    intro: "Начни с четырёх белых рёбер. У каждого ребра два цвета.",
    instructions: [
      "Держи жёлтый центр сверху. Собери вокруг него четыре белых ребра белым цветом вверх. Если место наверху занято, освободи его поворотом U.",
      "Поверни верх так, чтобы боковой цвет одного из белых рёбер совпал с центром под ним. Держи эту сторону перед собой.",
      "Сделай F2, чтобы опустить ребро к белому центру. Повтори для трёх оставшихся рёбер.",
    ],
    options: [{ label: "Опустить белое ребро", formula: "F2" }],
    check: "Проверка. Снизу белый крест, а сбоку цвета всех четырёх рёбер совпадают с центрами.",
  },
  {
    name: "Белые углы",
    intro: "Дополни белый крест четырьмя углами и собери первый слой.",
    instructions: [
      "Оставь белый крест снизу. Найди наверху белый угол и определи его место по двум другим цветам.",
      "Держи нужное место спереди справа внизу. Поворотом U поставь угол прямо над ним.",
      "Повторяй формулу целиком, пока угол не встанет на место. Если белый угол застрял внизу, поставь его спереди справа, выполни формулу, чтобы поднять его, и начни заново с верхнего слоя.",
    ],
    options: [{ label: "Вставить угол справа", formula: "R U R' U'" }],
    check: "Проверка. Белая сторона собрана, а нижний ряд каждой боковой стороны совпадает с её центром.",
  },
  {
    name: "Средний слой",
    intro: "Поставь на место четыре ребра без жёлтого цвета.",
    instructions: [
      "Найди наверху ребро без жёлтого. Совмести его боковой цвет с центром и держи эту сторону перед собой.",
      "Посмотри на второй цвет ребра. Если центр этого цвета справа — выбери «Вправо». Если слева — «Влево».",
      "Если все нужные рёбра застряли в среднем слое, вставь на место одного из них любое верхнее ребро. Нужная деталь выйдет наверх.",
    ],
    options: [
      { label: "Вправо", formula: "U R U' R' U' F' U F" },
      { label: "Влево", formula: "U' L' U L U F U' F'" },
    ],
    check: "Проверка. Нижние два ряда на каждой боковой грани собраны.",
  },
  {
    name: "Жёлтый крест",
    intro: "Поверни четыре верхних ребра жёлтым вверх. Пока смотри только на верхний центр и рёбра.",
    instructions: [
      "Держи жёлтую сторону сверху. Если видишь линию, расположи её слева направо. Если угол — держи жёлтые рёбра сзади и слева.",
      "Выполни формулу. Если начинал с точки или угла, проверь новый узор, выставь его по подсказке и повтори.",
    ],
    options: [
      { label: "Линия", pattern: [3, 4, 5], formula: crossFormula },
      { label: "Угол", pattern: [1, 3, 4], formula: crossFormula, sample: [crossFormula, crossFormula].join(" ") },
      { label: "Точка", pattern: [4], formula: crossFormula, sample: [crossFormula, crossFormula, "U", crossFormula].join(" ") },
    ],
    check: "Проверка. На верхней стороне виден жёлтый крест. Боковые цвета рёбер выровняем дальше.",
  },
  {
    name: "Рёбра креста",
    intro: "Совмести боковые цвета жёлтых рёбер с четырьмя центрами.",
    instructions: [
      "Покрути верхнюю грань и найди положение, где совпадают хотя бы два ребра. Если совпали все четыре, переходи к углам.",
      "Если два совпавших ребра рядом, разверни весь куб так, чтобы они были сзади и справа. Формула поменяет местами переднее и левое ребро.",
      "Если совпавшие рёбра друг напротив друга, выполни формулу с любой стороны, затем снова покрути верх до двух соседних совпадений и примени формулу по предыдущей подсказке.",
    ],
    options: [{ label: "Поменять два ребра", formula: "R U R' U R U2 R' U" }],
    check: "Проверка. Все четыре ребра креста совпадают с боковыми центрами.",
  },
  {
    name: "Места жёлтых углов",
    intro: "Поставь углы на свои места по трём цветам. Жёлтая наклейка пока может смотреть вбок.",
    instructions: [
      "Найди угол, чьи три цвета совпадают с тремя соседними центрами. Держи его сверху спереди справа, разворачивая весь куб.",
      "Выполни формулу. Она оставит этот угол на месте и переставит остальные три. Если надо, повтори с той же стороны.",
      "Если ни одного угла на месте, сделай формулу один раз с любой стороны, затем снова найди правильный угол.",
    ],
    options: [{ label: "Переставить три угла", formula: "U R U' L' U R' U' L" }],
    check: "Проверка. Каждый жёлтый угол стоит между центрами своих трёх цветов.",
  },
  {
    name: "Поворот жёлтых углов",
    intro: "Осталось развернуть жёлтые наклейки вверх.",
    instructions: [
      "Держи жёлтый центр сверху, а неповёрнутый угол — сверху спереди справа.",
      "Делай формулу целиком два или четыре раза, пока жёлтая наклейка этого угла не окажется сверху. Нижние слои временно перемешаются. Всегда заканчивай последним ходом D.",
      "Поверни только верхнюю грань, чтобы подвести следующий угол на то же место. Сохраняй переднюю грань и повтори формулу для каждого неповёрнутого угла.",
      "Когда весь верх станет жёлтым, поверни верхнюю грань до совпадения боковых цветов.",
    ],
    options: [
      { label: "Один цикл", formula: turnCorner, sample: twistExample },
      { label: "Пример с двумя углами", formula: twistExample, title: "Сборка примера целиком" },
    ],
    check: "Проверка. Все шесть сторон однотонные. Кубик собран!",
  },
];

const byId = id => document.getElementById(id);
const ui = Object.fromEntries([
  "cube", "mini-cube", "reset-cube", "hero-move", "practice-name", "practice-count",
  "step-list", "progress-text", "progress-bars", "lesson-number", "lesson-title", "lesson-intro",
  "instructions", "lesson-cases", "lesson-check", "formula-title", "copy-formula", "tokens",
  "previous-move", "next-move", "move-status", "current-move", "previous-lesson", "next-lesson",
].map(id => [id, byId(id)]));

let lessonIndex = 0;
let optionIndex = 0;
let moves = [];
let frames = [];
let turnIndex = 0;

function makeElement(tag, className, label) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (label) element.textContent = label;
  return element;
}

function indexLabel(index) {
  return String(index + 1).padStart(2, "0");
}

const views = [ui.cube, ui["mini-cube"]].map(view => {
  const cellMap = new Map();
  for (const face of ["U", "F", "R"]) {
    const side = makeElement("div", "face face-" + face.toLowerCase());
    side.setAttribute("aria-hidden", "true");
    Cube.positions.forEach((position, index) => {
      if (position.face !== face) return;
      const cell = makeElement("span", "sticker", index % 9 === 4 ? face : "");
      side.append(cell);
      cellMap.set(index, cell);
    });
    view.append(side);
  }
  return cellMap;
});

const links = steps.map(({ name }, index) => {
  const link = makeElement("a", "step-link");
  link.href = "#step-" + (index + 1);
  link.append(makeElement("b", "", indexLabel(index)), makeElement("span", "", name));
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openStep(index);
    if (matchMedia("(max-width: 760px)").matches) ui["lesson-title"].scrollIntoView({ block: "nearest" });
  });
  ui["step-list"].append(link);
  return link;
});

const progress = steps.map(() => {
  const bar = makeElement("i");
  ui["progress-bars"].append(bar);
  return bar;
});

function openStep(index) {
  const hash = "#step-" + (index + 1);
  if (location.hash !== hash) history.pushState(null, "", hash);
  selectStep(index);
}

function stepFromHash() {
  const match = /^#step-([1-7])$/.exec(location.hash);
  return match ? Number(match[1]) - 1 : 0;
}

function selectStep(index) {
  lessonIndex = index;
  const lesson = steps[index];
  ui["lesson-number"].textContent = indexLabel(index);
  ui["lesson-title"].textContent = lesson.name;
  ui["lesson-intro"].textContent = lesson.intro;
  ui["instructions"].replaceChildren(...lesson.instructions.map(instruction => makeElement("li", "", instruction)));
  ui["lesson-check"].textContent = lesson.check;
  ui["practice-name"].textContent = lesson.name;
  ui["progress-text"].textContent = "Шаг " + (index + 1) + " из " + steps.length;
  ui["previous-lesson"].disabled = index === 0;
  ui["next-lesson"].textContent = index === steps.length - 1 ? "К первому шагу" : "Следующий шаг";
  links.forEach((link, position) => {
    if (position === index) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
    progress[position].classList.toggle("active", position <= index);
  });

  const multiple = lesson.options.length > 1;
  ui["lesson-cases"].className = multiple ? "cases" : "";
  ui["lesson-cases"].replaceChildren(...(multiple ? lesson.options.map((option, position) => {
    const button = makeElement("button", "quiet-button" + (option.pattern ? " cross-case" : ""), option.label);
    button.type = "button";
    if (option.pattern) {
      const grid = makeElement("span", "cross-pattern");
      grid.setAttribute("aria-hidden", "true");
      for (let cell = 0; cell < 9; cell++) grid.append(makeElement("i", option.pattern.includes(cell) ? "yellow" : ""));
      button.prepend(grid);
    }
    button.addEventListener("click", () => selectOption(position));
    return button;
  }) : []));
  selectOption(0);
}

function selectOption(index) {
  optionIndex = index;
  const lesson = steps[lessonIndex];
  const option = lesson.options[index];
  moves = option.formula.split(" ");
  frames = [Cube.inverseSample(option.sample || option.formula)];
  for (const move of moves) frames.push(Cube.turn(frames[frames.length - 1], move));
  ui["formula-title"].textContent = option.title || (lesson.options.length === 1 ? option.label : "Формула");
  ui["copy-formula"].textContent = "Копировать";
  Array.from(ui["lesson-cases"].children).forEach((button, position) => button.setAttribute("aria-pressed", String(position === index)));
  ui.tokens.replaceChildren(...moves.map((move, position) => {
    const button = makeElement("button", "token", move);
    button.type = "button";
    button.title = Cube.describe(move);
    button.setAttribute("aria-label", "Ход " + (position + 1) + ", " + button.title);
    button.addEventListener("click", () => showTurn(position + 1));
    return button;
  }));
  showTurn(0);
}

function showTurn(index) {
  const before = frames[turnIndex];
  const state = frames[index];
  turnIndex = index;
  const final = index === moves.length;
  const count = "Ход " + index + " из " + moves.length;
  ui["practice-count"].textContent = count;
  ui["move-status"].textContent = count;
  ui["previous-move"].disabled = index === 0;
  ui["next-move"].textContent = final ? "Повторить" : "Следующий ход";
  ui["hero-move"].textContent = ui["next-move"].textContent;
  const move = moves[index - 1];
  ui["current-move"].textContent = move ? move + " · " + Cube.describe(move) : "Нажми «Следующий ход», чтобы увидеть поворот.";

  for (const cells of views) {
    for (const [position, cell] of cells) {
      cell.style.setProperty("--sticker", Cube.colors[state[position]]);
      cell.classList.remove("turned");
      if (index && before && before[position] !== state[position]) {
        requestAnimationFrame(() => cell.classList.add("turned"));
      }
    }
  }
  Array.from(ui.tokens.children).forEach((token, position) => {
    token.classList.toggle("done", position < index);
    if (position === index - 1) token.setAttribute("aria-current", "step");
    else token.removeAttribute("aria-current");
  });
}

function nextTurn() {
  showTurn(turnIndex === moves.length ? 0 : turnIndex + 1);
}

function goToLesson(index) {
  openStep(index);
  byId("guide").scrollIntoView({ block: "start" });
}

ui["hero-move"].addEventListener("click", nextTurn);
ui["next-move"].addEventListener("click", nextTurn);
ui["previous-move"].addEventListener("click", () => showTurn(turnIndex - 1));
ui["reset-cube"].addEventListener("click", () => showTurn(0));
ui["previous-lesson"].addEventListener("click", () => goToLesson(lessonIndex - 1));
ui["next-lesson"].addEventListener("click", () => goToLesson((lessonIndex + 1) % steps.length));
ui["copy-formula"].addEventListener("click", async () => {
  const currentLesson = lessonIndex;
  const currentOption = optionIndex;
  const formula = moves.join(" ");
  let copied = false;
  try {
    await navigator.clipboard.writeText(formula);
    copied = true;
  } catch {
    const range = document.createRange();
    range.selectNodeContents(ui.tokens);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }
  if (currentLesson === lessonIndex && currentOption === optionIndex) {
    ui["copy-formula"].textContent = copied ? "Скопировано" : "Формула выделена";
  }
});

window.addEventListener("popstate", () => selectStep(stepFromHash()));
selectStep(stepFromHash());
