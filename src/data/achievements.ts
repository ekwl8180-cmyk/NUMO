export const achievements = [
  { id: 'first10', title: 'Первые 10 задач', description: 'Реши десять задач', icon: '✦', check: (s: number, _c: number, _days: number, _percentMaster: boolean) => s >= 10 },
  { id: 'perfect5', title: '5 без ошибок', description: 'Пять верных ответов подряд', icon: '◎', check: (_s: number, c: number) => c >= 5 },
  { id: 'week', title: 'Неделя с NUMO', description: 'Занимайся семь дней подряд', icon: '◷', check: (_s: number, _c: number, days: number) => days >= 7 },
  { id: 'percent', title: 'Мастер процентов', description: 'Реши 10 задач на проценты', icon: '％', check: (_s: number, _c: number, _d: number, percentMaster: boolean) => percentMaster },
];
