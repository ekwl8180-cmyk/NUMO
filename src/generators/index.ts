import type { Difficulty, Question, TopicId } from '../types';

const int = (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = <T,>(items: T[]) => items[int(0, items.length - 1)];
const shuffle = <T,>(items: T[]) => [...items].sort(() => Math.random() - 0.5);
const gcd = (a: number, b: number): number => b ? gcd(b, a % b) : Math.abs(a);
const fraction = (top: number, bottom: number) => {
  const divisor = gcd(top, bottom);
  const numerator = top / divisor;
  const denominator = bottom / divisor;
  return denominator === 1 ? String(numerator) : `${numerator}/${denominator}`;
};

function answerOptions(answer: string, wrong: (number | string)[]) {
  const values = [...new Set([answer, ...wrong.map(String)])].slice(0, 4);
  const match = answer.match(/^(\d+)\/(\d+)$/);
  let delta = 1;
  while (values.length < 4) {
    const candidate = match ? `${Number(match[1]) + delta}/${match[2]}` : String(Number(answer) + delta * 2);
    if (!values.includes(candidate)) values.push(candidate);
    delta += 1;
  }
  return shuffle(values);
}

function question(topic: TopicId, difficulty: Difficulty, prompt: string, answer: number | string, wrong: (number | string)[], explanation: string[]): Question {
  const textAnswer = String(answer);
  if (!/^\d+(?:\/\d+)?$/.test(textAnswer)) throw new Error(`Недопустимый ответ генератора: ${textAnswer}`);
  return { topic, difficulty, prompt, answer: textAnswer, options: answerOptions(textAnswer, wrong), explanation };
}

function arithmetic(level: Difficulty): Question {
  if (level === 1) return pick([
    () => { const a = int(12, 49), b = int(11, 39); return question('arithmetic', level, `${a} + ${b} = ?`, a + b, [a + b + 10, a + b - 10, a + b + 1], ['Складываем десятки и единицы.', `${a} + ${b} = ${a + b}.`]); },
    () => { const answer = int(20, 70), b = int(14, 38), a = answer + b; return question('arithmetic', level, `${a} − ${b} = ?`, answer, [answer + 10, answer - 10, b], [`Вычитаем ${b} из ${a}.`, `${a} − ${b} = ${answer}.`]); },
    () => { const a = int(3, 9), b = int(3, 9); return question('arithmetic', level, `${a} × ${b} = ?`, a * b, [a + b, a * (b + 1), a * b - a], [`${a} × ${b} = ${a * b}.`]); },
  ])();
  if (level === 2) return pick([
    () => { const a = int(14, 38), b = int(4, 11), c = int(3, 8), answer = a + b * c; return question('arithmetic', level, `${a} + ${b} × ${c} = ?`, answer, [(a + b) * c, a * b + c, answer + b], [`Сначала умножение: ${b} × ${c} = ${b * c}.`, `${a} + ${b * c} = ${answer}.`]); },
    () => { const divisor = int(3, 9), answer = int(8, 18), add = int(7, 29), total = divisor * answer + add; return question('arithmetic', level, `(${total} − ${add}) ÷ ${divisor} = ?`, answer, [answer + 2, answer - 2, divisor], [`В скобках: ${total} − ${add} = ${divisor * answer}.`, `${divisor * answer} ÷ ${divisor} = ${answer}.`]); },
    () => { const a = int(6, 12), b = int(3, 8), c = int(4, 9), answer = (a + b) * c; return question('arithmetic', level, `(${a} + ${b}) × ${c} = ?`, answer, [a + b * c, a * c + b, answer - c], [`Сначала скобки: ${a} + ${b} = ${a + b}.`, `${a + b} × ${c} = ${answer}.`]); },
  ])();
  return pick([
    () => { const divisor = int(4, 9), quotient = int(18, 36), add = int(15, 38), multiplier = int(3, 7), total = divisor * quotient + add, answer = (total - add) / divisor * multiplier; return question('arithmetic', level, `(${total} − ${add}) ÷ ${divisor} × ${multiplier} = ?`, answer, [quotient + multiplier, total - add, answer - multiplier], [`В скобках: ${total} − ${add} = ${divisor * quotient}.`, `Делим на ${divisor}: ${quotient}; затем ${quotient} × ${multiplier} = ${answer}.`]); },
    () => { const a = int(18, 30), b = int(7, 12), c = int(5, 10), d = int(3, 7), answer = a * b - c * d; return question('arithmetic', level, `${a} × ${b} − ${c} × ${d} = ?`, answer, [a * b - c, a * b + c * d, answer + d], [`Считаем умножения: ${a * b} и ${c * d}.`, `${a * b} − ${c * d} = ${answer}.`]); },
    () => { const a = int(48, 96), b = int(4, 9), c = int(5, 12), divisor = int(3, 8), total = (a + b * c) * divisor, answer = total / divisor - b * c; return question('arithmetic', level, `${total} ÷ ${divisor} − ${b} × ${c} = ?`, answer, [total - b * c, a + b * c, answer + c], [`Сначала: ${total} ÷ ${divisor} = ${a + b * c} и ${b} × ${c} = ${b * c}.`, `${a + b * c} − ${b * c} = ${answer}.`]); },
  ])();
}

function fractions(level: Difficulty): Question {
  if (level === 1) return pick([
    () => { const pairs = [[1, 2], [2, 3], [3, 4], [3, 5], [4, 5]]; const [a, b] = pick(pairs); const [c, d] = pick(pairs.filter(([top, bottom]) => top / bottom !== a / b)); const answer = a / b > c / d ? `${a}/${b}` : `${c}/${d}`; return question('fractions', level, `Какая дробь больше: ${a}/${b} или ${c}/${d}?`, answer, [`${a}/${b}`, `${c}/${d}`, '1/2'], ['Сравниваем, какую часть целого составляет каждая дробь.', `Больше ${answer}.`]); },
    () => { const denominator = pick([3, 4, 5, 6, 8]), numerator = int(1, denominator - 1), answer = denominator - numerator; return question('fractions', level, `Целое разделили на ${denominator} равных частей и взяли ${numerator}. Сколько частей осталось?`, answer, [numerator, denominator, answer + 1], [`Всего частей ${denominator}.`, `${denominator} − ${numerator} = ${answer}.`]); },
  ])();
  if (level === 2) return pick([
    () => { const denominator = pick([6, 8, 10, 12]), a = int(1, denominator - 3), b = int(1, denominator - a - 1), top = a + b, answer = fraction(top, denominator); return question('fractions', level, `${a}/${denominator} + ${b}/${denominator} = ?`, answer, [fraction(top + 1, denominator), fraction(Math.abs(a - b), denominator), `${top}/${denominator * 2}`], [`Знаменатели одинаковые: складываем числители ${a} + ${b}.`, `${top}/${denominator} = ${answer}.`]); },
    () => { const denominator = pick([3, 4, 5, 6]), unit = int(6, 16), total = denominator * unit, numerator = int(2, denominator - 1), answer = numerator * unit; return question('fractions', level, `Найди ${numerator}/${denominator} от числа ${total}.`, answer, [unit, total - answer, answer + unit], [`Одна ${denominator}-я часть: ${total} ÷ ${denominator} = ${unit}.`, `${unit} × ${numerator} = ${answer}.`]); },
  ])();
  return pick([
    () => { const [a, b, c, d] = pick([[2, 3, 3, 4], [3, 5, 2, 3], [5, 6, 3, 8]] as [number, number, number, number][]); const top = a * d + c * b, bottom = b * d, answer = fraction(top, bottom); return question('fractions', level, `${a}/${b} + ${c}/${d} = ?`, answer, [fraction(a + c, bottom), fraction(Math.abs(a * d - c * b), bottom), fraction(top + 1, bottom)], [`Общий знаменатель — ${bottom}: ${a}/${b} = ${a * d}/${bottom}, ${c}/${d} = ${c * b}/${bottom}.`, `${top}/${bottom} = ${answer}.`]); },
    () => { const total = 720, firstDenominator = pick([3, 4, 5, 6]), firstNumerator = int(1, firstDenominator - 1), first = total * firstNumerator / firstDenominator, remaining = total - first, secondDenominator = pick([2, 3, 4]), secondNumerator = int(1, secondDenominator - 1), answer = remaining * secondNumerator / secondDenominator; return question('fractions', level, `Из ${total} страниц прочитали ${firstNumerator}/${firstDenominator} книги, затем ${secondNumerator}/${secondDenominator} от оставшихся. Сколько страниц прочитали во второй раз?`, answer, [first, total * secondNumerator / secondDenominator, remaining - answer], [`После первого чтения осталось ${total} − ${first} = ${remaining} страниц.`, `${secondNumerator}/${secondDenominator} от ${remaining} — это ${answer}.`]); },
    () => { const total = pick([240, 360, 480]), [firstNumerator, firstDenominator] = pick([[3, 4], [3, 5], [4, 5], [5, 6]] as [number, number][]), secondNumerator = pick([1, 2]), secondDenominator = pick([5, 6]); const first = total * firstNumerator / firstDenominator, second = total * secondNumerator / secondDenominator, answer = first - second; return question('fractions', level, `От ${total} деталей взяли ${firstNumerator}/${firstDenominator} для первого макета и ${secondNumerator}/${secondDenominator} для второго. На сколько деталей для первого макета взяли больше?`, answer, [first + second, second, total - first], [`Для первого макета: ${total} × ${firstNumerator}/${firstDenominator} = ${first}. Для второго: ${second}.`, `${first} − ${second} = ${answer}.`]); },
  ])();
}

function percentages(level: Difficulty): Question {
  if (level === 1) { const total = pick([80, 100, 120, 200, 300]), percent = pick([10, 20, 25, 50]), answer = total * percent / 100; return question('percentages', level, `Сколько составляет ${percent}% от ${total}?`, answer, [total - answer, percent, answer + 10], [`${percent}% = ${percent / 100} от целого.`, `${total} × ${percent / 100} = ${answer}.`]); }
  if (level === 2) return pick([
    () => { const price = pick([800, 1200, 1600, 2000, 2400]), percent = pick([10, 20, 25, 30]), discount = price * percent / 100, answer = price - discount; return question('percentages', level, `Книга стоила ${price} ₽. Скидка ${percent}%. Сколько она стоит теперь?`, answer, [discount, price - percent, answer + 100], [`Скидка: ${price} × ${percent}% = ${discount} ₽.`, `${price} − ${discount} = ${answer} ₽.`]); },
    () => { const total = pick([120, 160, 200, 240, 300]), percent = pick([15, 20, 25, 30]), answer = total * percent / 100; return question('percentages', level, `В кружке ${total} учеников, ${percent}% выбрали робототехнику. Сколько это учеников?`, answer, [total - answer, percent, answer + total / 10], [`Находим ${percent}% от ${total}.`, `${total} × ${percent / 100} = ${answer}.`]); },
  ])();
  return pick([
    () => { const original = pick([1600, 2400, 3200, 4000]), firstPercent = pick([10, 20, 25]), secondPercent = pick([10, 20, 25]), afterFirst = original * (100 - firstPercent) / 100, answer = afterFirst * (100 - secondPercent) / 100; return question('percentages', level, `Цена ${original} ₽. Сначала скидка ${firstPercent}%, затем дополнительная скидка ${secondPercent}% от новой цены. Какова итоговая цена?`, answer, [original * (100 - firstPercent - secondPercent) / 100, afterFirst, original - original * secondPercent / 100], [`После первой скидки: ${original} × ${(100 - firstPercent) / 100} = ${afterFirst} ₽.`, `Вторая скидка считается от новой цены: ${afterFirst} × ${(100 - secondPercent) / 100} = ${answer} ₽.`]); },
    () => { const base = pick([400, 800, 1200, 1600, 2000]), increase = pick([10, 20, 25]), decrease = pick([10, 20, 25]), raised = base * (100 + increase) / 100, answer = raised * (100 - decrease) / 100; return question('percentages', level, `Число ${base} увеличили на ${increase}%, а затем уменьшили на ${decrease}% от нового значения. Какой результат?`, answer, [base, base * (100 + increase - decrease) / 100, base * (100 - decrease) / 100], [`После увеличения: ${base} × ${(100 + increase) / 100} = ${raised}.`, `Уменьшаем именно ${raised}: ${raised} × ${(100 - decrease) / 100} = ${answer}.`]); },
    () => { const original = pick([800, 1200, 1600, 2000]), discount = pick([20, 25, 40, 50]), reduced = original * (100 - discount) / 100, markup = pick([20, 25, 50]), answer = reduced * (100 + markup) / 100; return question('percentages', level, `После скидки ${discount}% товар стоит ${reduced} ₽. Затем цену повысили на ${markup}%. Какова новая цена?`, answer, [original, reduced + markup, reduced * (100 - markup) / 100], [`Цена после скидки уже равна ${reduced} ₽.`, `${reduced} × ${(100 + markup) / 100} = ${answer} ₽.`]); },
  ])();
}

function equations(level: Difficulty): Question {
  if (level === 1) { const x = int(4, 25), b = int(2, 12), add = Math.random() > .5; return question('equations', level, add ? `x + ${b} = ${x + b}` : `x − ${b} = ${x - b}`, x, [x + b, Math.max(0, x - b), b], [add ? `Вычитаем ${b} из обеих частей.` : `Прибавляем ${b} к обеим частям.`, `x = ${x}.`]); }
  if (level === 2) return pick([
    () => { const x = int(4, 16), a = int(2, 6), b = int(3, 15), c = a * x - b; return question('equations', level, `${a}x − ${b} = ${c}`, x, [(c + b) / a + 1, x + 1, x - 1], [`Прибавляем ${b}: ${a}x = ${c + b}.`, `Делим на ${a}: x = ${x}.`]); },
    () => { const x = int(3, 14), a = int(2, 5), b = int(3, 12), c = a * (x + b); return question('equations', level, `${a}(x + ${b}) = ${c}`, x, [c / a, x + b, Math.max(1, x - b)], [`Делим на ${a}: x + ${b} = ${c / a}.`, `Вычитаем ${b}: x = ${x}.`]); },
  ])();
  return pick([
    () => { const x = int(8, 20), a = int(3, 6), d = int(1, 2), b = int(2, 8), c = int(3, 12), right = a * (x + b) - c - d * x; return question('equations', level, `${a}(x + ${b}) − ${c} = ${d}x + ${right}`, x, [x + b, x + 3, x + 2], [`Раскрываем скобки и переносим ${d}x: ${a - d}x + ${a * b - c} = ${right}.`, `${a - d}x = ${right - (a * b - c)}, поэтому x = ${x}.`]); },
    () => { const x = int(20, 35), a = int(4, 7), b = int(2, 5), c = int(1, 4), d = int(1, a - 2), left = a * (x - b) + c, right = d * x; const constant = left - right; return question('equations', level, `${a}(x − ${b}) + ${c} = ${d}x + ${constant}`, x, [x - b, x + 1, x + b], [`Раскрываем скобки: ${a}x − ${a * b} + ${c} = ${d}x + ${constant}.`, `Собираем x: ${a - d}x = ${constant + a * b - c}, значит x = ${x}.`]); },
    () => { const x = int(8, 18), a = int(3, 6), b = int(2, 7), c = int(1, a - 1), d = int(1, 4), result = a * (x + b) - c * (x - d); return question('equations', level, `${a}(x + ${b}) − ${c}(x − ${d}) = ${result}`, x, [x + 2, x + b, x - d], [`Раскрываем обе скобки: ${a}x + ${a * b} − ${c}x + ${c * d} = ${result}.`, `${a - c}x = ${result - a * b - c * d}, значит x = ${x}.`]); },
  ])();
}

function geometry(level: Difficulty): Question {
  if (level === 1) { const a = int(3, 12), b = int(3, 12), answer = 2 * (a + b); return question('geometry', level, `У прямоугольника стороны ${a} см и ${b} см. Найди периметр.`, answer, [a * b, a + b, answer + 4], ['Периметр — сумма всех сторон.', `P = 2 × (${a} + ${b}) = ${answer} см.`]); }
  if (level === 2) return pick([
    () => { const a = int(4, 14), b = int(3, 12), answer = a * b; return question('geometry', level, `Найди площадь прямоугольника со сторонами ${a} см и ${b} см.`, answer, [2 * (a + b), a + b, answer + a], ['Площадь равна длине, умноженной на ширину.', `${a} × ${b} = ${answer} см².`]); },
    () => { const a = pick([40, 50, 65, 70]), b = pick([35, 45, 55, 60]), answer = 180 - a - b; return question('geometry', level, `В треугольнике два угла равны ${a}° и ${b}°. Чему равен третий угол?`, answer, [a + b, 180 - a, 180 - b], ['Сумма углов треугольника равна 180°.', `180° − ${a}° − ${b}° = ${answer}°.`]); },
  ])();
  return pick([
    () => { const width = int(14, 28), height = int(12, 24), cutWidth = int(3, width - 4), cutHeight = int(3, height - 4), answer = width * height - cutWidth * cutHeight; return question('geometry', level, `Из прямоугольника ${width} м × ${height} м вырезали прямоугольник ${cutWidth} м × ${cutHeight} м. Какова площадь оставшейся фигуры?`, answer, [width * height, cutWidth * cutHeight, 2 * (width + height)], [`Площадь большого прямоугольника: ${width} × ${height} = ${width * height} м².`, `Вырезали ${cutWidth * cutHeight} м²: ${width * height} − ${cutWidth * cutHeight} = ${answer} м².`]); },
    () => { const [a, b, hypotenuse] = pick([[9, 12, 15], [8, 15, 17], [7, 24, 25]] as [number, number, number][]); const scale = pick([2, 3]), answer = (a + b + hypotenuse) * scale; return question('geometry', level, `У прямоугольного треугольника катеты ${a} см и ${b} см. Его стороны увеличили в ${scale} раза. Найди новый периметр.`, answer, [(a + b + hypotenuse), (a + b) * scale, hypotenuse * scale], [`Гипотенуза: ${hypotenuse} см, исходный периметр ${a} + ${b} + ${hypotenuse} = ${a + b + hypotenuse}.`, `При увеличении всех сторон в ${scale} раза периметр: ${a + b + hypotenuse} × ${scale} = ${answer} см.`]); },
    () => { const shortBase = pick([12, 16, 20]), longBase = pick([24, 28, 32]), height = pick([6, 8, 10]), answer = (shortBase + longBase) * height / 2; return question('geometry', level, `Основания трапеции ${shortBase} см и ${longBase} см, высота ${height} см. Найди площадь трапеции.`, answer, [shortBase * height, longBase * height, (shortBase + longBase) * height], [`Складываем основания: ${shortBase} + ${longBase} = ${shortBase + longBase}.`, `S = (${shortBase} + ${longBase}) × ${height} ÷ 2 = ${answer} см².`]); },
  ])();
}

function logic(level: Difficulty): Question {
  if (level === 1) { const start = int(1, 12), step = int(2, 8), answer = start + step * 4; return question('logic', level, `Продолжи ряд: ${start}, ${start + step}, ${start + 2 * step}, ${start + 3 * step}, …`, answer, [answer + step, answer - step, start * step], [`Каждый раз прибавляем ${step}.`, `${start + 3 * step} + ${step} = ${answer}.`]); }
  if (level === 2) return pick([
    () => { const start = int(2, 5), factor = int(2, 4), answer = start * factor ** 4; return question('logic', level, `Продолжи ряд: ${start}, ${start * factor}, ${start * factor ** 2}, ${start * factor ** 3}, …`, answer, [answer + start, answer / factor, start * factor ** 3 + factor], [`Каждый раз умножаем на ${factor}.`, `${start * factor ** 3} × ${factor} = ${answer}.`]); },
    () => { const start = int(3, 10), first = int(2, 6), second = int(4, 9), answer = start + first + second + first + second; return question('logic', level, `Продолжи ряд: ${start}, ${start + first}, ${start + first + second}, ${start + first + second + first}, …`, answer, [answer + first, answer - second, answer + 1], [`Прибавления чередуются: +${first}, +${second}.`, `После ${start + first + second + first} прибавляем ${second}: ${answer}.`]); },
  ])();
  return pick([
    () => { const start = int(4, 12), terms = [start, start + 4, start + 10, start + 18, start + 28], answer = start + 40; return question('logic', level, `Продолжи ряд: ${terms.join(', ')}, …`, answer, [start + 36, start + 42, start + 48], ['Разности растут на 2: +4, +6, +8, +10.', `Следующая разность +12: ${start + 28} + 12 = ${answer}.`]); },
    () => { const start = int(3, 8), multiplier = int(2, 4), add = int(5, 12), second = start * multiplier, third = second + add, fourth = third * multiplier, answer = fourth + add; return question('logic', level, `Продолжи ряд: ${start}, ${second}, ${third}, ${fourth}, …`, answer, [fourth * multiplier, fourth - add, third + add], [`Действия чередуются: ×${multiplier}, +${add}, ×${multiplier}, +${add}.`, `${fourth} + ${add} = ${answer}.`]); },
    () => { const digits = pick([5, 6, 7]), answer = digits * (digits - 1) * (digits - 2); return question('logic', level, `Из ${digits} разных ненулевых цифр составляют трёхзначные числа без повторений. Сколько чисел можно составить?`, answer, [digits ** 3, digits * (digits - 1), answer - digits], [`Для сотен есть ${digits} вариантов, для десятков ${digits - 1}, для единиц ${digits - 2}.`, `${digits} × ${digits - 1} × ${digits - 2} = ${answer}.`]); },
    () => { const ratio = pick([2, 3]), girls = ratio === 2 ? 4 : 3, boys = girls - 1, answer = girls + boys; return question('logic', level, `У каждой девочки в семье братьев столько же, сколько сестёр. У каждого мальчика сестёр в ${ratio} раза больше, чем братьев. Сколько всего детей в семье?`, answer, [girls, boys, answer + 1], [`Если девочек ${girls}, у каждой ${girls - 1} сестры, значит мальчиков ${boys}.`, `У мальчика ${girls} сестёр и ${boys - 1} братьев — условие выполняется. Всего ${answer}.`]); },
  ])();
}

const creators: Record<TopicId, (level: Difficulty) => Question> = { arithmetic, fractions, percentages, equations, geometry, logic };
const recent = new Map<string, string[]>();

export function generateQuestion(topic: TopicId, difficulty: Difficulty): Question {
  const key = `${topic}-${difficulty}`;
  let next = creators[topic](difficulty);
  const previous = recent.get(key) ?? [];
  let attempts = 0;
  while (previous.includes(next.prompt) && attempts < 30) { next = creators[topic](difficulty); attempts += 1; }
  recent.set(key, [next.prompt, ...previous].slice(0, 15));
  return next;
}
