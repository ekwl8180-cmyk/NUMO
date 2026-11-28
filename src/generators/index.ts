import type { Difficulty, Question, TopicId } from '../types';

const int = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const shuffled = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
const options = (answer: string, wrong: string[]) => {
  const result = [...new Set([answer, ...wrong])].slice(0, 4);
  const fraction = answer.match(/^(\d+)\/(\d+)$/);
  let offset = 1;
  while (result.length < 4) {
    const candidate = fraction
      ? `${Number(fraction[1]) + offset}/${fraction[2]}`
      : String(Number(answer) + offset);
    if (!result.includes(candidate)) result.push(candidate);
    offset += 1;
  }
  return shuffled(result);
};
const numOptions = (answer: number, step = 1) => options(String(answer), [String(answer + step), String(Math.max(0, answer - step)), String(answer + step * 2), String(answer - step * 2)]);
const recent = new Map<TopicId, string[]>();

function arithmetic(level: Difficulty): Question {
  let a = int(2, 20), b = int(2, 12), c = int(2, 8), prompt = '', answer = 0;
  if (level === 1) {
    const op = int(0, 2);
    if (op === 0) { prompt = `${a} + ${b} = ?`; answer = a + b; }
    else if (op === 1) { a += b; prompt = `${a} − ${b} = ?`; answer = a - b; }
    else { a = int(2, 9); b = int(2, 9); prompt = `${a} × ${b} = ?`; answer = a * b; }
  } else if (level === 2) {
    prompt = `${a} + ${b} × ${c} = ?`; answer = a + b * c;
  } else {
    a = int(12, 30); b = int(3, 12); c = int(2, 9);
    prompt = `(${a} − ${b}) × ${c} = ?`; answer = (a - b) * c;
  }
  return { topic: 'arithmetic', difficulty: level, prompt, answer: String(answer), options: numOptions(answer, level === 1 ? 2 : 5), explanation: [`Сначала выполняем действия в правильном порядке.`, `Ответ: ${answer}.`] };
}

function fractions(level: Difficulty): Question {
  if (level === 1) {
    const pairs = [[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [4, 5]];
    const [n1, d1] = pairs[int(0, pairs.length - 1)];
    const [n2, d2] = pairs.filter(([n, d]) => n !== n1 || d !== d1)[int(0, pairs.length - 2)];
    const first = n1 / d1, second = n2 / d2;
    const answer = first > second ? `${n1}/${d1}` : `${n2}/${d2}`;
    const wrong = [first > second ? `${n2}/${d2}` : `${n1}/${d1}`, '1/2', '3/4', '2/3'].filter((x) => x !== answer);
    return { topic: 'fractions', difficulty: level, prompt: `Какая дробь больше: ${n1}/${d1} или ${n2}/${d2}?`, answer, options: options(answer, wrong), explanation: [`Сравним значения дробей: ${n1}/${d1} = ${first.toFixed(2)}, ${n2}/${d2} = ${second.toFixed(2)}.`, `Больше ${answer}.`] };
  }
  if (level === 2) {
    const d = [4, 6, 8, 10][int(0, 3)];
    const a = int(1, d - 2), b = int(1, d - a);
    const operation = Math.random() > 0.5 ? '+' : '−';
    const top = operation === '+' ? a + b : Math.max(a, b) - Math.min(a, b);
    const answer = top === d ? '1' : `${top}/${d}`;
    const prompt = operation === '+' ? `${a}/${d} + ${b}/${d} = ?` : `${Math.max(a, b)}/${d} − ${Math.min(a, b)}/${d} = ?`;
    return { topic: 'fractions', difficulty: level, prompt, answer, options: options(answer, [`${top + 1}/${d}`, `${Math.max(1, top - 1)}/${d}`, `${top}/${d * 2}`]), explanation: [`Знаменатели одинаковые — складываем/вычитаем числители.`, `Получаем ${top}/${d}${top === d ? ' = 1' : ''}.`] };
  }
  const n = int(1, 3), d = n + int(1, 3), unit = int(2, 6);
  const whole = d * unit;
  const answer = unit * n;
  return { topic: 'fractions', difficulty: level, prompt: `В коробке ${whole} печений. ${n}/${d} от них уже съели. Сколько печений съели?`, answer: String(answer), options: numOptions(answer, 2), explanation: [`Разделим ${whole} на ${d} равных частей: ${whole} ÷ ${d} = ${unit}.`, `Возьмём ${n} части: ${unit} × ${n} = ${answer}.`] };
}

function percentages(level: Difficulty): Question {
  if (level === 1) {
    const base = [50, 80, 100, 120, 200, 300][int(0, 5)];
    const pct = [10, 20, 25, 50][int(0, 3)];
    const answer = base * pct / 100;
    return { topic: 'percentages', difficulty: level, prompt: `Сколько составляет ${pct}% от ${base}?`, answer: String(answer), options: numOptions(answer, Math.max(2, pct / 5)), explanation: [`${pct}% — это ${pct / 100} от целого.`, `${base} × ${pct / 100} = ${answer}.`] };
  }
  if (level === 2) {
    const price = [800, 1200, 1600, 2000, 2400][int(0, 4)];
    const pct = [10, 20, 25, 30][int(0, 3)];
    const answer = price * (100 - pct) / 100;
    return { topic: 'percentages', difficulty: level, prompt: `Книга стоила ${price} ₽. Скидка ${pct}%. Сколько она стоит теперь?`, answer: String(answer), options: numOptions(answer, 100), explanation: [`Скидка: ${price} × ${pct}% = ${price * pct / 100} ₽.`, `Новая цена: ${price} − ${price * pct / 100} = ${answer} ₽.`] };
  }
  const original = [80, 100, 120, 160, 200, 240][int(0, 5)];
  const pct = [20, 25, 50][int(0, 2)];
  const reduced = original * (100 - pct) / 100;
  return { topic: 'percentages', difficulty: level, prompt: `После скидки ${pct}% товар стоит ${reduced} ₽. Сколько он стоил до скидки?`, answer: String(original), options: numOptions(original, 20), explanation: [`После скидки осталось ${100 - pct}% первоначальной цены.`, `${reduced} ÷ ${(100 - pct) / 100} = ${original} ₽.`] };
}

function equations(level: Difficulty): Question {
  if (level === 1) {
    const x = int(4, 25), b = int(2, 12), add = Math.random() > .5;
    return { topic: 'equations', difficulty: level, prompt: add ? `x + ${b} = ${x + b}` : `x − ${b} = ${x - b}`, answer: String(x), options: numOptions(x), explanation: [add ? `Перенесём ${b} вправо: x = ${x + b} − ${b}.` : `Прибавим ${b} к обеим частям.`, `x = ${x}.`] };
  }
  if (level === 2) {
    const x = int(3, 12), a = int(2, 5), b = int(2, 10), c = a * x - b;
    return { topic: 'equations', difficulty: level, prompt: `${a}x − ${b} = ${c}`, answer: String(x), options: numOptions(x), explanation: [`Прибавим ${b}: ${a}x = ${c + b}.`, `Разделим на ${a}: x = ${x}.`] };
  }
  const x = int(2, 10), a = int(2, 4), b = int(1, 7), c = int(2, 8), result = a * (x + b) - c;
  return { topic: 'equations', difficulty: level, prompt: `${a}(x + ${b}) − ${c} = ${result}`, answer: String(x), options: numOptions(x), explanation: [`Прибавим ${c} и разделим на ${a}: x + ${b} = ${(result + c) / a}.`, `Вычтем ${b}: x = ${x}.`] };
}

function geometry(level: Difficulty): Question {
  if (level === 1) {
    const a = int(3, 12), b = int(3, 12), answer = 2 * (a + b);
    return { topic: 'geometry', difficulty: level, prompt: `У прямоугольника стороны ${a} см и ${b} см. Найди периметр.`, answer: String(answer), options: numOptions(answer, 4), explanation: [`Периметр — сумма всех сторон: ${a} + ${b} + ${a} + ${b}.`, `P = 2 × (${a} + ${b}) = ${answer} см.`] };
  }
  if (level === 2) {
    const a = int(4, 14), b = int(3, 12), answer = a * b;
    return { topic: 'geometry', difficulty: level, prompt: `Найди площадь прямоугольника со сторонами ${a} см и ${b} см.`, answer: String(answer), options: numOptions(answer, 6), explanation: [`Площадь прямоугольника равна длине, умноженной на ширину.`, `${a} × ${b} = ${answer} см².`] };
  }
  const a = [40, 50, 65, 70][int(0, 3)], b = [35, 45, 55, 60][int(0, 3)], answer = 180 - a - b;
  return { topic: 'geometry', difficulty: level, prompt: `В треугольнике два угла равны ${a}° и ${b}°. Чему равен третий угол?`, answer: String(answer), options: numOptions(answer, 10), explanation: [`Сумма углов треугольника равна 180°.`, `180° − ${a}° − ${b}° = ${answer}°.`] };
}

function logic(level: Difficulty): Question {
  if (level === 1) {
    const start = int(1, 12), step = int(2, 8), answer = start + step * 4;
    return { topic: 'logic', difficulty: level, prompt: `Продолжи ряд: ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, …`, answer: String(answer), options: numOptions(answer, step), explanation: [`Каждый раз прибавляем ${step}.`, `${start + 3 * step} + ${step} = ${answer}.`] };
  }
  if (level === 2) {
    const start = int(2, 5), factor = int(2, 4), answer = start * factor ** 4;
    return { topic: 'logic', difficulty: level, prompt: `Продолжи ряд: ${start}, ${start * factor}, ${start * factor ** 2}, ${start * factor ** 3}, …`, answer: String(answer), options: numOptions(answer, start), explanation: [`Каждый раз умножаем предыдущее число на ${factor}.`, `${start * factor ** 3} × ${factor} = ${answer}.`] };
  }
  return { topic: 'logic', difficulty: level, prompt: `У Маши братьев столько же, сколько сестёр. У её брата сестёр вдвое больше, чем братьев. Сколько всего детей в семье?`, answer: '7', options: numOptions(7), explanation: [`Если в семье 4 девочки, у каждой девочки 3 сестры и 3 брата.`, `У мальчика 4 сестры и 2 брата — сестёр вдвое больше. Всего детей 4 + 3 = 7.`] };
}

const creators: Record<TopicId, (level: Difficulty) => Question> = {
  arithmetic, fractions, percentages, equations, geometry, logic,
};

export function generateQuestion(topic: TopicId, difficulty: Difficulty): Question {
  let question = creators[topic](difficulty);
  const previous = recent.get(topic) ?? [];
  let attempts = 0;
  while (previous.includes(question.prompt) && attempts < 12) {
    question = creators[topic](difficulty);
    attempts += 1;
  }
  recent.set(topic, [question.prompt, ...previous].slice(0, 6));
  return question;
}
