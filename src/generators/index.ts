import type { Difficulty, Question, TopicId } from '../types';

const int = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(items: T[]) => items[int(0, items.length - 1)];
const shuffled = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : Math.abs(a);
const fraction = (top: number, bottom: number) => {
  if (top === 0) return '0';
  if (top === bottom) return '1';
  const divisor = gcd(top, bottom);
  return `${top / divisor}/${bottom / divisor}`;
};
const options = (answer: string, wrong: string[]) => {
  const result = [...new Set([answer, ...wrong])].slice(0, 4);
  const matched = answer.match(/^(\d+)\/(\d+)$/);
  let offset = 1;
  while (result.length < 4) {
    const candidate = matched ? `${Number(matched[1]) + offset}/${matched[2]}` : String(Number(answer) + offset);
    if (!result.includes(candidate)) result.push(candidate);
    offset += 1;
  }
  return shuffled(result);
};
const q = (topic: TopicId, difficulty: Difficulty, prompt: string, answer: number | string, wrong: (number | string)[], explanation: string[]): Question => ({
  topic, difficulty, prompt, answer: String(answer), options: options(String(answer), wrong.map(String)), explanation,
});
const recent = new Map<string, string[]>();

function arithmetic(level: Difficulty): Question {
  if (level === 1) return pick([
    () => { const a = int(12, 49), b = int(11, 39); return q('arithmetic', level, `${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 1], ['Складываем десятки и единицы.', `${a} + ${b} = ${a + b}.`]); },
    () => { const b = int(14, 38), answer = int(20, 70), a = answer + b; return q('arithmetic', level, `${a} − ${b} = ?`, answer, [answer + 10, answer - 10, b], [`Вычитаем ${b} из ${a}.`, `${a} − ${b} = ${answer}.`]); },
    () => { const a = int(3, 9), b = int(3, 9); return q('arithmetic', level, `${a} × ${b} = ?`, a * b, [a + b, a * (b + 1), a * b - a], [`Это ${b} групп по ${a}.`, `${a} × ${b} = ${a * b}.`]); },
  ])();
  if (level === 2) return pick([
    () => { const a = int(14, 38), b = int(4, 11), c = int(3, 8), answer = a + b * c; return q('arithmetic', level, `${a} + ${b} × ${c} = ?`, answer, [a * b + c, (a + b) * c, answer + b], [`Сначала умножение: ${b} × ${c} = ${b * c}.`, `${a} + ${b * c} = ${answer}.`]); },
    () => { const divisor = int(3, 9), quotient = int(6, 18), add = int(7, 29), total = divisor * quotient + add; return q('arithmetic', level, `(${total} − ${add}) ÷ ${divisor} = ?`, quotient, [quotient + 2, quotient - 2, divisor], [`Сначала скобки: ${total} − ${add} = ${divisor * quotient}.`, `${divisor * quotient} ÷ ${divisor} = ${quotient}.`]); },
    () => { const a = int(6, 12), b = int(3, 8), c = int(4, 9), answer = (a + b) * c; return q('arithmetic', level, `(${a} + ${b}) × ${c} = ?`, answer, [a + b * c, a * c + b, answer - c], [`Сначала скобки: ${a} + ${b} = ${a + b}.`, `${a + b} × ${c} = ${answer}.`]); },
  ])();
  return pick([
    () => { const divisor = int(3, 8), quotient = int(12, 27), a = int(7, 24), b = int(3, 11), product = divisor * quotient + b, answer = (product - b) / divisor + a; return q('arithmetic', level, `(${product} − ${b}) ÷ ${divisor} + ${a} = ?`, answer, [answer + divisor, answer - a, product / divisor], [`В скобках: ${product} − ${b} = ${divisor * quotient}.`, `${divisor * quotient} ÷ ${divisor} = ${quotient}, затем ${quotient} + ${a} = ${answer}.`]); },
    () => { const a = int(8, 15), b = int(4, 9), c = int(5, 12), d = int(3, 8), answer = a * b - c * d; return q('arithmetic', level, `${a} × ${b} − ${c} × ${d} = ?`, answer, [a * b - c, a * (b - c) * d, answer + d], [`Сначала оба умножения: ${a} × ${b} = ${a * b}, ${c} × ${d} = ${c * d}.`, `${a * b} − ${c * d} = ${answer}.`]); },
    () => { const a = int(25, 56), b = int(3, 7), c = int(4, 9), d = int(2, 6), answer = a - b * c + d; return q('arithmetic', level, `${a} − ${b} × ${c} + ${d} = ?`, answer, [((a - b) * c) + d, a - b * (c + d), answer + c], [`Сначала умножение: ${b} × ${c} = ${b * c}.`, `${a} − ${b * c} + ${d} = ${answer}.`]); },
  ])();
}

function fractions(level: Difficulty): Question {
  if (level === 1) return pick([
    () => { const pairs = [[1, 2], [2, 3], [3, 4], [3, 5], [4, 5]]; const [n1, d1] = pick(pairs); const [n2, d2] = pick(pairs.filter(([n, d]) => n / d !== n1 / d1)); const answer = n1 / d1 > n2 / d2 ? `${n1}/${d1}` : `${n2}/${d2}`; return q('fractions', level, `Какая дробь больше: ${n1}/${d1} или ${n2}/${d2}?`, answer, [`${n1}/${d1}`, `${n2}/${d2}`, '1/2'], ['Сравним дроби как части одного целого.', `Больше ${answer}.`]); },
    () => { const d = pick([3, 4, 5, 6, 8]), n = int(1, d - 1), answer = d - n; return q('fractions', level, `Целое разделили на ${d} равных частей и взяли ${n}. Сколько частей осталось?`, answer, [n, d, answer + 1], [`Всего частей ${d}.`, `${d} − ${n} = ${answer} частей.`]); },
  ])();
  if (level === 2) return pick([
    () => { const d = pick([6, 8, 10, 12]), a = int(1, d - 3), b = int(1, d - a - 1), top = a + b, answer = fraction(top, d); return q('fractions', level, `${a}/${d} + ${b}/${d} = ?`, answer, [fraction(top + 1, d), fraction(Math.max(1, a - b), d), `${top}/${d * 2}`], [`Знаменатели равны, складываем числители: ${a} + ${b} = ${top}.`, `${top}/${d} = ${answer}.`]); },
    () => { const d = pick([6, 8, 10, 12]), b = int(1, d - 2), a = int(b + 1, d - 1), top = a - b, answer = fraction(top, d); return q('fractions', level, `${a}/${d} − ${b}/${d} = ?`, answer, [fraction(a + b, d), fraction(top + 1, d), fraction(top, d * 2)], [`Знаменатели равны, вычитаем числители: ${a} − ${b} = ${top}.`, `${top}/${d} = ${answer}.`]); },
    () => { const denominator = pick([3, 4, 5, 6]), multiplier = int(4, 12), total = denominator * multiplier, numerator = int(2, denominator - 1), answer = numerator * multiplier; return q('fractions', level, `Найди ${numerator}/${denominator} от числа ${total}.`, answer, [multiplier, total - answer, answer + multiplier], [`${total} ÷ ${denominator} = ${multiplier} — это одна часть.`, `${multiplier} × ${numerator} = ${answer}.`]); },
  ])();
  return pick([
    () => { const d1 = pick([3, 4, 5, 6]), d2 = pick([4, 5, 6, 8]), a = int(1, d1 - 1), b = int(1, d2 - 1), top = a * d2 + b * d1, bottom = d1 * d2, answer = fraction(top, bottom); return q('fractions', level, `${a}/${d1} + ${b}/${d2} = ?`, answer, [fraction(a + b, bottom), fraction(Math.abs(a * d2 - b * d1), bottom), fraction(top + 1, bottom)], [`Приводим к знаменателю ${bottom}: ${a}/${d1} = ${a * d2}/${bottom}, ${b}/${d2} = ${b * d1}/${bottom}.`, `Складываем: ${top}/${bottom} = ${answer}.`]); },
    () => { const total = pick([120, 240, 360]), firstDen = pick([3, 4, 5, 6]), firstNum = int(1, firstDen - 1), first = total * firstNum / firstDen, remainder = total - first, secondDen = pick([2, 3, 4]), secondNum = int(1, secondDen - 1), second = remainder * secondNum / secondDen; return q('fractions', level, `Из ${total} страниц прочитали ${firstNum}/${firstDen} книги, а затем ${secondNum}/${secondDen} от оставшихся. Сколько страниц прочитали во второй раз?`, second, [first, total * secondNum / secondDen, remainder - second], [`После первого чтения осталось ${total} − ${first} = ${remainder} страниц.`, `${secondNum}/${secondDen} от ${remainder} — это ${second}.`]); },
    () => { const box = pick([48, 60, 72, 84]), d1 = pick([3, 4, 6]), n1 = int(1, d1 - 1), d2 = pick([3, 4, 6]), n2 = int(1, d2 - 1), answer = box * n1 / d1 + box * n2 / d2; return q('fractions', level, `Есть два одинаковых набора по ${box} деталей. Для первой модели взяли ${n1}/${d1} одного набора, для второй — ${n2}/${d2} другого. Сколько деталей взяли всего?`, answer, [box * n1 / d1, box * n2 / d2, box - answer], [`Для первой модели: ${box} × ${n1}/${d1} = ${box * n1 / d1}.`, `Для второй: ${box} × ${n2}/${d2} = ${box * n2 / d2}; всего ${answer}.`]); },
  ])();
}

function percentages(level: Difficulty): Question {
  if (level === 1) { const base = pick([50, 80, 100, 120, 200, 300]), pct = pick([10, 20, 25, 50]), answer = base * pct / 100; return q('percentages', level, `Сколько составляет ${pct}% от ${base}?`, answer, [base - answer, pct, answer + 10], [`${pct}% = ${pct / 100} от целого.`, `${base} × ${pct / 100} = ${answer}.`]); }
  if (level === 2) return pick([
    () => { const price = pick([800, 1200, 1600, 2000, 2400]), pct = pick([10, 20, 25, 30]), answer = price * (100 - pct) / 100; return q('percentages', level, `Книга стоила ${price} ₽. Скидка ${pct}%. Сколько она стоит теперь?`, answer, [price * pct / 100, price - pct, answer + 100], [`Скидка: ${price} × ${pct}% = ${price * pct / 100} ₽.`, `${price} − ${price * pct / 100} = ${answer} ₽.`]); },
    () => { const total = pick([120, 160, 200, 240, 300]), pct = pick([15, 20, 25, 30]), answer = total * pct / 100; return q('percentages', level, `В кружке ${total} учеников, ${pct}% из них выбрали робототехнику. Сколько это учеников?`, answer, [total - answer, pct, answer + total / 10], [`Находим ${pct}% от ${total}.`, `${total} × ${pct / 100} = ${answer}.`]); },
  ])();
  return pick([
    () => { const original = pick([400, 600, 800, 1200, 1600]), discount = pick([10, 20, 25]), markup = pick([10, 20, 25]), afterDiscount = original * (100 - discount) / 100, answer = afterDiscount * (100 + markup) / 100; return q('percentages', level, `Цена ${original} ₽. Сначала скидка ${discount}%, затем на новую цену наценка ${markup}%. Какова итоговая цена?`, answer, [original, original * (100 - discount + markup) / 100, afterDiscount], [`После скидки: ${original} × ${(100 - discount) / 100} = ${afterDiscount} ₽.`, `После наценки: ${afterDiscount} × ${(100 + markup) / 100} = ${answer} ₽.`]); },
    () => { const original = pick([80, 100, 120, 160, 200, 240]), pct = pick([20, 25, 40, 50]), reduced = original * (100 - pct) / 100; return q('percentages', level, `После скидки ${pct}% товар стоит ${reduced} ₽. Сколько он стоил до скидки?`, original, [reduced, reduced * (100 + pct) / 100, original - 20], [`После скидки осталось ${100 - pct}% первоначальной цены.`, `${reduced} ÷ ${(100 - pct) / 100} = ${original} ₽.`]); },
    () => { const base = pick([200, 300, 400, 500]), increase = pick([10, 20, 25]), decrease = pick([10, 20, 25]), answer = base * (100 + increase) / 100 * (100 - decrease) / 100; return q('percentages', level, `Число ${base} увеличили на ${increase}%, а затем уменьшили на ${decrease}%. Какой результат?`, answer, [base, base * (100 + increase - decrease) / 100, base * (100 - decrease) / 100], [`После увеличения: ${base} × ${(100 + increase) / 100} = ${base * (100 + increase) / 100}.`, `Затем уменьшаем новый результат: ${answer}.`]); },
  ])();
}

function equations(level: Difficulty): Question {
  if (level === 1) { const x = int(4, 25), b = int(2, 12), add = Math.random() > .5; return q('equations', level, add ? `x + ${b} = ${x + b}` : `x − ${b} = ${x - b}`, x, [x + b, x - b, b], [add ? `Вычтем ${b} из обеих частей.` : `Прибавим ${b} к обеим частям.`, `x = ${x}.`]); }
  if (level === 2) return pick([
    () => { const x = int(4, 16), a = int(2, 6), b = int(3, 15), c = a * x - b; return q('equations', level, `${a}x − ${b} = ${c}`, x, [c / a, x + 1, x - 1], [`Прибавим ${b}: ${a}x = ${c + b}.`, `Разделим на ${a}: x = ${x}.`]); },
    () => { const x = int(3, 14), a = int(2, 5), b = int(3, 12), c = a * (x + b); return q('equations', level, `${a}(x + ${b}) = ${c}`, x, [c / a, x + b, x - b], [`Делим обе части на ${a}: x + ${b} = ${c / a}.`, `Вычитаем ${b}: x = ${x}.`]); },
  ])();
  return pick([
    () => { const x = int(3, 15), a = int(2, 5), b = int(1, 8), c = int(2, 9), left = a * (x + b) - c; return q('equations', level, `${a}(x + ${b}) − ${c} = ${left}`, x, [left / a, x + b, x + c], [`Прибавим ${c}: ${a}(x + ${b}) = ${left + c}.`, `Делим на ${a} и вычитаем ${b}: x = ${x}.`]); },
    () => { const x = int(3, 14), a = int(3, 7), b = int(1, 6), c = int(2, 5), right = a * x + b - c; return q('equations', level, `${a}x + ${b} = ${right + c}`, x, [(right + c) / a, x + 2, x - 2], [`Вычитаем ${b}: ${a}x = ${right + c - b}.`, `Делим на ${a}: x = ${x}.`]); },
    () => { const x = int(4, 18), a = int(2, 5), b = int(1, 7), c = int(1, 5), d = a * (x + b) - c * x; return q('equations', level, `${a}(x + ${b}) − ${c}x = ${d}`, x, [d / (a - c), x + b, x - b], [`Раскрываем скобки: ${a}x + ${a * b} − ${c}x = ${d}.`, `${a - c}x = ${d - a * b}, значит x = ${x}.`]); },
  ])();
}

function geometry(level: Difficulty): Question {
  if (level === 1) { const a = int(3, 12), b = int(3, 12), answer = 2 * (a + b); return q('geometry', level, `У прямоугольника стороны ${a} см и ${b} см. Найди периметр.`, answer, [a * b, a + b, answer + 4], ['Периметр — сумма всех сторон.', `P = 2 × (${a} + ${b}) = ${answer} см.`]); }
  if (level === 2) return pick([
    () => { const a = int(4, 14), b = int(3, 12), answer = a * b; return q('geometry', level, `Найди площадь прямоугольника со сторонами ${a} см и ${b} см.`, answer, [2 * (a + b), a + b, answer + a], ['Площадь равна длине, умноженной на ширину.', `${a} × ${b} = ${answer} см².`]); },
    () => { const a = pick([40, 50, 65, 70]), b = pick([35, 45, 55, 60]), answer = 180 - a - b; return q('geometry', level, `В треугольнике два угла равны ${a}° и ${b}°. Чему равен третий угол?`, answer, [a + b, 180 - a, 180 - b], ['Сумма углов треугольника равна 180°.', `180° − ${a}° − ${b}° = ${answer}°.`]); },
  ])();
  return pick([
    () => { const [a, b, hypotenuse] = pick([[6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25]] as [number, number, number][]); return q('geometry', level, `Катеты прямоугольного треугольника ${a} см и ${b} см. Найди гипотенузу.`, hypotenuse, [a + b, hypotenuse - 1, Math.abs(a - b)], [`По теореме Пифагора: c² = ${a}² + ${b}² = ${a * a + b * b}.`, `c = ${hypotenuse} см.`]); },
    () => { const width = int(5, 14), length = int(9, 20), border = int(1, 3), outer = (width + border * 2) * (length + border * 2), inner = width * length, answer = outer - inner; return q('geometry', level, `Клумба ${width} м × ${length} м окружена дорожкой шириной ${border} м. Какова площадь дорожки?`, answer, [inner, outer, 2 * (width + length)], [`Внешний прямоугольник: ${width + border * 2} × ${length + border * 2} = ${outer}.`, `Вычитаем площадь клумбы ${inner}: ${outer} − ${inner} = ${answer} м².`]); },
    () => { const a = int(6, 14), b = int(4, 12), scale = int(2, 4), answer = a * b * scale * scale; return q('geometry', level, `Стороны прямоугольника ${a} см и ${b} см увеличили в ${scale} раза. Какова новая площадь?`, answer, [a * b * scale, a * b + scale, a * b * 2], [`Новые стороны: ${a * scale} см и ${b * scale} см.`, `${a * scale} × ${b * scale} = ${answer} см².`]); },
  ])();
}

function logic(level: Difficulty): Question {
  if (level === 1) { const start = int(1, 12), step = int(2, 8), answer = start + step * 4; return q('logic', level, `Продолжи ряд: ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, …`, answer, [answer + step, answer - step, start * step], [`Каждый раз прибавляем ${step}.`, `${start + 3 * step} + ${step} = ${answer}.`]); }
  if (level === 2) return pick([
    () => { const start = int(2, 5), factor = int(2, 4), answer = start * factor ** 4; return q('logic', level, `Продолжи ряд: ${start}, ${start * factor}, ${start * factor ** 2}, ${start * factor ** 3}, …`, answer, [answer + start, answer / factor, start * factor ** 3 + factor], [`Каждый раз умножаем на ${factor}.`, `${start * factor ** 3} × ${factor} = ${answer}.`]); },
    () => { const start = int(3, 10), first = int(2, 6), second = int(4, 9), answer = start + first + second + first + second; return q('logic', level, `Продолжи ряд: ${start}, ${start + first}, ${start + first + second}, ${start + first + second + first}, …`, answer, [answer + first, answer - second, answer + 1], [`Прибавления чередуются: +${first}, +${second}.`, `После ${start + first + second + first} прибавляем ${second}: ${answer}.`]); },
  ])();
  return pick([
    () => { const start = int(2, 7), answer = start + 4 + 6 + 8 + 10; return q('logic', level, `Продолжи ряд: ${start}, ${start + 4}, ${start + 10}, ${start + 18}, ${start + 28}, …`, answer, [answer + 2, answer - 2, start + 4 * 6], ['Разности растут на 2: +4, +6, +8, +10.', `Следующая разность +12, значит ${start + 28} + 12 = ${answer}.`]); },
    () => { const a = int(2, 6), b = int(3, 8), c = int(4, 9), answer = a * b * c + c; return q('logic', level, `Продолжи ряд: ${a}, ${a * b}, ${a * b + c}, ${a * b * c}, … Правило повторяется: ×${b}, +${c}, ×${b}, +${c}.`, answer, [a * b * c * b, a * b * c - c, answer + c], [`После ${a * b * c} по правилу нужно прибавить ${c}.`, `${a * b * c} + ${c} = ${answer}.`]); },
    () => { const ratio = pick([2, 3]), sisters = ratio === 2 ? 4 : 3, brothers = sisters - 1, answer = sisters + brothers; return q('logic', level, `У каждой девочки в семье братьев столько же, сколько сестёр. У каждого мальчика сестёр в ${ratio} раза больше, чем братьев. Сколько всего детей в семье?`, answer, [sisters, brothers, answer + 1], [`Пусть девочек ${sisters}, тогда у каждой ${sisters - 1} сестры и столько же братьев — значит мальчиков ${brothers}.`, `У мальчика ${sisters} сестёр и ${brothers - 1} братьев; условие выполняется. Всего ${answer}.`]); },
    () => { const count = pick([4, 5, 6]), answer = count * (count - 1); return q('logic', level, `Из ${count} разных цифр составляют двузначные числа без повторения цифр. Сколько таких чисел можно составить?`, answer, [count * count, count, answer - count], [`На место десятков можно поставить ${count} цифр.`, `На место единиц остаётся ${count - 1}: ${count} × ${count - 1} = ${answer}.`]); },
  ])();
}

const creators: Record<TopicId, (level: Difficulty) => Question> = { arithmetic, fractions, percentages, equations, geometry, logic };

export function generateQuestion(topic: TopicId, difficulty: Difficulty): Question {
  const key = `${topic}-${difficulty}`;
  let next = creators[topic](difficulty);
  const previous = recent.get(key) ?? [];
  let attempts = 0;
  while (previous.includes(next.prompt) && attempts < 24) { next = creators[topic](difficulty); attempts += 1; }
  recent.set(key, [next.prompt, ...previous].slice(0, 12));
  return next;
}
