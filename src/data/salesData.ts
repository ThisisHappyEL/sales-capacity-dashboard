export type PeriodKey = 'june' | 'july' | 'august';
export type FunnelMode = 'warm' | 'hot';

export interface PeriodData {
  key: PeriodKey;
  label: string;
  warmPerDay: number;
  hotPerDay: number;
  warmGrowthVsJune: string;
  hotGrowthVsJune: string;
  ratioText: string;
  note: string;
}

export const PERIODS: Record<PeriodKey, PeriodData> = {
  june: {
    key: 'june',
    label: 'Июнь',
    warmPerDay: 92,
    hotPerDay: 9,
    warmGrowthVsJune: 'База (0%)',
    hotGrowthVsJune: 'База (0%)',
    ratioText: '1 горячая на 10,2 тёплых',
    note: 'Стартовый уровень нагрузки перед летним ростом.',
  },
  july: {
    key: 'july',
    label: 'Июль',
    warmPerDay: 127,
    hotPerDay: 14,
    warmGrowthVsJune: '+38% к июню',
    hotGrowthVsJune: '+56% к июню',
    ratioText: '1 горячая на 9,1 тёплых',
    note: 'Устойчивый рост вебинарного трафика и доли заявок.',
  },
  august: {
    key: 'august',
    label: 'Август',
    warmPerDay: 176,
    hotPerDay: 18,
    warmGrowthVsJune: '+91% к июню',
    hotGrowthVsJune: '×2 (+100%) к июню',
    ratioText: '1 горячая на 9,8 тёплых',
    note: 'Поток почти удвоился; текущий аутсорс не держит вечерний SLA.',
  },
};

export interface FunnelStep {
  title: string;
  rate: number;
  desc: string;
}

export const FUNNEL_DATA: Record<FunnelMode, { label: string; subtitle: string; steps: FunnelStep[] }> = {
  warm: {
    label: 'Тёплые контакты',
    subtitle: 'Конверсия на 100 новых тёплых контактов (итоговая оплата — 7%)',
    steps: [
      { title: 'Входящий контакт', rate: 100, desc: 'База для расчёта' },
      { title: 'Начали диалог', rate: 64, desc: 'Удалось вовлечь в переписку или звонок' },
      { title: 'Оформили заказ / внесли предоплату', rate: 18, desc: 'Перешли к покупке программы' },
      { title: 'Полностью оплатили за 14 дней', rate: 7, desc: 'Финальная конверсия в деньги' },
    ],
  },
  hot: {
    label: 'Горячие заявки',
    subtitle: 'Конверсия на 100 горячих заявок — в 6,1 раза выше тёплых (итоговая оплата — 43%)',
    steps: [
      { title: 'Горячая заявка', rate: 100, desc: 'Целевой запрос после вебинара' },
      { title: 'Начали диалог', rate: 82, desc: 'Высокая готовность к общению' },
      { title: 'Оформили заказ / внесли предоплату', rate: 61, desc: 'Большинство доходит до сделки' },
      { title: 'Полностью оплатили за 14 дней', rate: 43, desc: 'Ключевой источник выручки' },
    ],
  },
};

export const OUTSOURCE_STATS = [
  { label: 'Менеджеров в штате подрядчика', value: '12 чел.' },
  { label: 'Среднее в смене', value: '9,2 чел.' },
  { label: 'Попыток звонка / день', value: '96 на мен.' },
  { label: 'Сообщений / день', value: '118 на мен.' },
  { label: 'Телефон (включая гудки)', value: '128 мин/день' },
  { label: 'Зафиксированная активность', value: '6,2 ч/день' },
];

export const STAFF_ASSUMPTIONS = {
  requiredDailyHours: 48,
  usefulHoursPerShift: 7,
  departmentDaysPerWeek: 7,
  employeeShiftsPerWeek: 6,
};
