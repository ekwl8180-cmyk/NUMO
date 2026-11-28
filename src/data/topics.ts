import type { TopicId } from '../types';

export const topics: { id: TopicId; name: string; caption: string; icon: string; color: string }[] = [
  { id: 'arithmetic', name: 'Арифметика', caption: 'Счёт и действия', icon: '＋', color: 'blue' },
  { id: 'fractions', name: 'Дроби', caption: 'Части и целое', icon: '½', color: 'purple' },
  { id: 'percentages', name: 'Проценты', caption: 'Доли в жизни', icon: '%', color: 'lime' },
  { id: 'equations', name: 'Уравнения', caption: 'Найди неизвестное', icon: 'x', color: 'violet' },
  { id: 'geometry', name: 'Геометрия', caption: 'Формы и размеры', icon: '△', color: 'cyan' },
  { id: 'logic', name: 'Логика', caption: 'Замечай закономерности', icon: '◇', color: 'orange' },
];

export const topicById = Object.fromEntries(topics.map((topic) => [topic.id, topic])) as Record<TopicId, (typeof topics)[number]>;
export const difficultyNames = { 1: 'Простой', 2: 'Средний', 3: 'Сложный' } as const;
