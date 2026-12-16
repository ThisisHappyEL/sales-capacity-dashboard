import { useState } from 'react';
import {
  TrendingUp,
  Clock,
  Users,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  Flame,
  MessageSquare,
  PhoneCall,
  X,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  PERIODS,
  FUNNEL_DATA,
  OUTSOURCE_STATS,
  STAFF_ASSUMPTIONS,
  type PeriodKey,
  type FunnelMode,
} from './data/salesData';

export function App() {
  const [period, setPeriod] = useState<PeriodKey>('august');
  const [funnelMode, setFunnelMode] = useState<FunnelMode>('hot');
  const [managersInShift, setManagersInShift] = useState<number>(7);
  const [isRecModalOpen, setIsRecModalOpen] = useState<boolean>(false);

  const currentPeriod = PERIODS[period];
  const currentFunnel = FUNNEL_DATA[funnelMode];

  // Расчёт по воронке на объём выбранного месяца
  const dailyBaseForFunnel =
    funnelMode === 'warm' ? currentPeriod.warmPerDay : currentPeriod.hotPerDay;
  const dailyDialogs = Math.round((dailyBaseForFunnel * currentFunnel.steps[1].rate) / 100);
  const dailyOrders = Math.round((dailyBaseForFunnel * currentFunnel.steps[2].rate) / 100);
  const dailyPaid = Number(((dailyBaseForFunnel * currentFunnel.steps[3].rate) / 100).toFixed(1));

  // Расчёт сценария смены
  const { requiredDailyHours, usefulHoursPerShift, departmentDaysPerWeek } = STAFF_ASSUMPTIONS;
  const totalAvailableHours = managersInShift * usefulHoursPerShift;
  const hoursPerManager = Number((requiredDailyHours / managersInShift).toFixed(1));
  const loadPercent = Math.round((hoursPerManager / usefulHoursPerShift) * 100);

  const staffAt6to1 = Math.ceil((managersInShift * departmentDaysPerWeek) / 6);
  const staffAt5to2 = Math.ceil((managersInShift * departmentDaysPerWeek) / 5);
  const staffWithReserve = Math.ceil(staffAt5to2 * 1.2);

  let scenarioStatus: {
    label: string;
    desc: string;
    badgeClass: string;
    barClass: string;
    Icon: typeof AlertTriangle;
  };

  if (managersInShift < 7) {
    scenarioStatus = {
      label: 'Дефицит',
      desc: `Не хватает ${(requiredDailyHours - totalAvailableHours).toFixed(0)} ч/день. Вечерний пик 18:30–22:30 не закрывается, горячие лиды остывают.`,
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      barClass: 'bg-rose-500',
      Icon: AlertTriangle,
    };
  } else if (managersInShift <= 8) {
    scenarioStatus = {
      label: 'Баланс',
      desc: 'Текущий поток (48 ч/день) закрывается без перегруза, но запас на запуски и болезни минимальный.',
      badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
      barClass: 'bg-emerald-500',
      Icon: CheckCircle2,
    };
  } else {
    scenarioStatus = {
      label: 'Резерв',
      desc: `Запас +${totalAvailableHours - requiredDailyHours} ч/день. Хватает на быстрый ответ (<15 мин), отпуска и сглаживание пиков.`,
      badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
      barClass: 'bg-indigo-500',
      Icon: ShieldCheck,
    };
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* БЛОК 1: HERO / УПРАВЛЕНЧЕСКОЕ РЕЗЮМЕ ЗА 30 СЕКУНД */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 ring-1 ring-teal-200">
                <span>NovaSkill • Отчёт для коммерческого директора</span>
                <span className="hidden sm:inline">• Июнь–Август 2026</span>
              </div>
              <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Стоит ли менять аутсорс на собственный отдел продаж?
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                <strong className="font-semibold text-slate-900">Вывод: да, поэтапно.</strong>{' '}
                Поток вырос вдвое, 64% лидов падают вечером, а аутсорс отвечает в среднем через{' '}
                <span className="font-semibold text-rose-700">8 ч 40 мин</span>. Для закрытия
                базы нужно <strong>7 чел. в смену</strong> (8–10 в штате, 12 с резервом).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setIsRecModalOpen(true)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 sm:w-auto"
              >
                <Sparkles className="h-4 w-4 text-teal-400" />
                Показать рекомендацию
              </button>
            </div>
          </div>

          {/* 4 ключевых метрики сразу на первом экране */}
          <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-500">Рост тёплых (лето)</div>
              <div className="mt-1 text-xl font-bold text-slate-900 sm:text-2xl">+91%</div>
              <div className="mt-0.5 text-xs text-slate-600">92 → 176 конт./день</div>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <div className="text-xs font-medium text-slate-500">Вечерний поток</div>
              <div className="mt-1 text-xl font-bold text-teal-700 sm:text-2xl">64%</div>
              <div className="mt-0.5 text-xs text-slate-600">с 18:30 до 22:30</div>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-3.5">
              <div className="text-xs font-medium text-rose-700">Медиана ответа</div>
              <div className="mt-1 text-xl font-bold text-rose-800 sm:text-2xl">8 ч 40 м</div>
              <div className="mt-0.5 text-xs text-rose-700">За 15 мин только 6%</div>
            </div>
            <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5">
              <div className="text-xs font-medium text-teal-800">Целевой штат</div>
              <div className="mt-1 text-xl font-bold text-teal-900 sm:text-2xl">10 → 12</div>
              <div className="mt-0.5 text-xs text-teal-800">7 в смену (48 ч/день)</div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* БЛОК 2: ДИНАМИКА ПОТОКА (ИНТЕРАКТИВ №1: ИЮНЬ / ИЮЛЬ / АВГУСТ) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                <TrendingUp className="h-4 w-4" />
                <span>Блок 1 • Динамика обращений</span>
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                Поток за лето вырос почти в 2 раза
              </h2>
            </div>

            {/* Переключатель периода */}
            <div
              role="group"
              aria-label="Выбор месяца"
              className="grid grid-cols-3 rounded-xl bg-slate-100 p-1 sm:inline-flex"
            >
              {(['june', 'july', 'august'] as PeriodKey[]).map((key) => {
                const active = period === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPeriod(key)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {PERIODS[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Данные выбранного месяца + график */}
          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-5">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Новые тёплые контакты / день
                  </span>
                  <span className="rounded-full bg-teal-100 px-2 py-0.5 text-[11px] font-semibold text-teal-800">
                    {currentPeriod.warmGrowthVsJune}
                  </span>
                </div>
                <div className="mt-1 text-3xl font-bold text-slate-900">
                  {currentPeriod.warmPerDay}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    Горячие заявки / день
                  </span>
                  <span className="rounded-full bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                    {currentPeriod.hotGrowthVsJune}
                  </span>
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-slate-900">
                    {currentPeriod.hotPerDay}
                  </span>
                  <span className="text-xs text-slate-500">{currentPeriod.ratioText}</span>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-slate-600">{currentPeriod.note}</p>
            </div>

            {/* Визуализация 3 месяцев + Пики живого запуска */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-4 lg:col-span-7">
              <div>
                <div className="mb-3 flex items-center justify-between text-xs font-medium text-slate-500">
                  <span>Сравнение по месяцам (контактов в день)</span>
                  <span>Отдел работает 7 дней/нед</span>
                </div>

                <div className="space-y-3">
                  {(['june', 'july', 'august'] as PeriodKey[]).map((key) => {
                    const item = PERIODS[key];
                    const isSelected = key === period;
                    const warmWidth = Math.round((item.warmPerDay / 176) * 100);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPeriod(key)}
                        className={`w-full rounded-lg p-2 text-left transition ${
                          isSelected
                            ? 'bg-white ring-2 ring-teal-500 shadow-sm'
                            : 'hover:bg-white/70'
                        }`}
                      >
                        <div className="mb-1 flex items-center justify-between text-xs">
                          <span className="font-semibold text-slate-800">{item.label}</span>
                          <span className="text-slate-600">
                            <strong>{item.warmPerDay}</strong> тёплых •{' '}
                            <strong className="text-amber-700">{item.hotPerDay}</strong> горячих
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              isSelected ? 'bg-teal-600' : 'bg-slate-400'
                            }`}
                            style={{ width: `${warmWidth}%` }}
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Пики запусков */}
              <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-200 pt-3 sm:grid-cols-3">
                <div className="rounded-lg bg-amber-50 px-3 py-2 text-xs">
                  <div className="font-medium text-amber-900">Живой запуск (средн.)</div>
                  <div className="text-base font-bold text-amber-800">420 конт./день</div>
                </div>
                <div className="rounded-lg bg-rose-50 px-3 py-2 text-xs">
                  <div className="font-medium text-rose-900">Пик запуска (2 дня)</div>
                  <div className="text-base font-bold text-rose-800">до 690 конт.</div>
                </div>
                <div className="rounded-lg bg-orange-50 px-3 py-2 text-xs">
                  <div className="font-medium text-orange-900">Пик горячих заявок</div>
                  <div className="text-base font-bold text-orange-800">86 за день</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* БЛОК 3: ПОЧЕМУ АУТСОРС НЕ СПРАВЛЯЕТСЯ (ТАЙМИНГ + СКОРОСТЬ + ЗАГРУЗКА) */}
        <section className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-rose-700">
              <Clock className="h-4 w-4" />
              <span>Блок 2 • Узкое горлышко скорости</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              64% потока — вечером, но ответ идёт 8 ч 40 мин
            </h2>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-rose-50 p-3 text-center">
                <div className="text-lg font-bold text-rose-800 sm:text-xl">8ч 40м</div>
                <div className="mt-0.5 text-[11px] leading-tight text-rose-700">
                  медиана 1-го касания
                </div>
              </div>
              <div className="rounded-xl bg-slate-100 p-3 text-center">
                <div className="text-lg font-bold text-slate-900 sm:text-xl">6%</div>
                <div className="mt-0.5 text-[11px] leading-tight text-slate-600">
                  ответ за 15 минут
                </div>
              </div>
              <div className="rounded-xl bg-slate-100 p-3 text-center">
                <div className="text-lg font-bold text-slate-900 sm:text-xl">34%</div>
                <div className="mt-0.5 text-[11px] leading-tight text-slate-600">
                  ответ за 3 раб. часа
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-2.5 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-slate-700">
              <div className="flex items-start gap-2">
                <MessageSquare className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  На <strong>65% входящих сообщений</strong> сначала отвечает только автоматика;
                  менеджер подключается позже или не подключается вообще.
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
                <span>
                  <strong>64% всех контактов</strong> приходят в окно <strong>18:30–22:30</strong>,
                  пики запусков длятся 2 дня — дневной график аутсорса теряет горячий интерес.
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-600">
              <PhoneCall className="h-4 w-4" />
              <span>Блок 3 • Текущая аутсорс-команда</span>
            </div>
            <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              9,2 чел. в смене, но полезной отдачи не хватает
            </h2>

            <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {OUTSOURCE_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3"
                >
                  <div className="text-base font-bold text-slate-900 sm:text-lg">{stat.value}</div>
                  <div className="mt-0.5 text-[11px] leading-tight text-slate-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-slate-600">
              Несмотря на 96 попыток звонка и 118 сообщений на менеджера, активность составляет{' '}
              <strong>6,2 часа</strong>, а телефон вместе с гудками занимает{' '}
              <strong>128 мин/день</strong> — ресурс сжигается на холостой дозвон вместо быстрой
              вечерней реакции.
            </p>
          </div>
        </section>

        {/* БЛОК 4: ВОРОНКА КОНВЕРСИИ (ИНТЕРАКТИВ №2: ТЁПЛЫЕ / ГОРЯЧИЕ) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700">
                <Flame className="h-4 w-4" />
                <span>Блок 4 • Воронка продаж</span>
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                {currentFunnel.subtitle}
              </h2>
            </div>

            {/* Переключатель воронки */}
            <div
              role="group"
              aria-label="Переключатель воронки"
              className="grid grid-cols-2 rounded-xl bg-slate-100 p-1 sm:inline-flex"
            >
              {(['warm', 'hot'] as FunnelMode[]).map((mode) => {
                const active = funnelMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFunnelMode(mode)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:px-4 sm:text-sm ${
                      active
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {FUNNEL_DATA[mode].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-8">
              {currentFunnel.steps.map((step, index) => (
                <div key={step.title} className="space-y-1">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium text-slate-800">
                      {index + 1}. {step.title}
                    </span>
                    <span className="font-bold text-slate-900">{step.rate}%</span>
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        funnelMode === 'hot' ? 'bg-amber-500' : 'bg-teal-600'
                      }`}
                      style={{ width: `${step.rate}%` }}
                    />
                  </div>
                  <div className="text-[11px] text-slate-500">{step.desc}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-4">
              <div>
                <div className="text-xs font-semibold text-slate-500">
                  Проекция на {currentPeriod.label.toLowerCase()} ({dailyBaseForFunnel}/день)
                </div>
                <div className="mt-3 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Начнут диалог:</span>
                    <strong className="text-slate-900">~{dailyDialogs} / день</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Заказы / предоплата:</span>
                    <strong className="text-slate-900">~{dailyOrders} / день</strong>
                  </div>
                  <div className="flex justify-between border-t border-slate-200 pt-2">
                    <span className="font-medium text-slate-800">Полные оплаты (14 дн.):</span>
                    <strong className="text-teal-700">~{dailyPaid} / день</strong>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
                Цена промедления: горячая заявка даёт <strong>43%</strong> оплат против{' '}
                <strong>7%</strong> у тёплого контакта — быстрый перехват горячих напрямую растит
                выручку.
              </p>
            </div>
          </div>
        </section>

        {/* БЛОК 5: КАЛЬКУЛЯТОР СОБСТВЕННОГО ШТАТА (ИНТЕРАКТИВ №3: СЛАЙДЕР) */}
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-teal-700">
                <Users className="h-4 w-4" />
                <span>Блок 5 • Расчёт собственного штата</span>
              </div>
              <h2 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                Сколько нужно менеджеров под 48 ч/день полезной нагрузки
              </h2>
            </div>

            <span
              className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-bold ${scenarioStatus.badgeClass}`}
            >
              <scenarioStatus.Icon className="h-3.5 w-3.5" />
              Статус: {scenarioStatus.label}
            </span>
          </div>

          <div className="mt-5 grid gap-6 lg:grid-cols-12">
            {/* Слайдер и кнопки сценариев */}
            <div className="space-y-4 rounded-xl border border-slate-200 bg-slate-50 p-4 lg:col-span-6">
              <div className="flex items-center justify-between">
                <label htmlFor="managers-slider" className="text-sm font-semibold text-slate-800">
                  Менеджеров в смене:
                </label>
                <span className="text-2xl font-bold text-slate-900">{managersInShift} чел.</span>
              </div>

              <input
                id="managers-slider"
                type="range"
                min={4}
                max={12}
                step={1}
                value={managersInShift}
                onChange={(e) => setManagersInShift(Number(e.target.value))}
                className="h-2 w-full cursor-pointer accent-teal-600"
              />

              <div className="grid grid-cols-4 gap-2">
                {[
                  { val: 5, label: '5 (риск)' },
                  { val: 7, label: '7 (норма)' },
                  { val: 9, label: '9 (аутсорс)' },
                  { val: 10, label: '10 (запас)' },
                ].map((preset) => (
                  <button
                    key={preset.val}
                    type="button"
                    onClick={() => setManagersInShift(preset.val)}
                    className={`rounded-lg border px-2 py-1.5 text-xs font-semibold transition ${
                      managersInShift === preset.val
                        ? 'border-teal-600 bg-teal-600 text-white'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>

              {/* Прогресс нагрузки на 1 человека */}
              <div className="space-y-1.5 pt-1">
                <div className="flex justify-between text-xs">
                  <span className="text-slate-600">Нагрузка на 1 менеджера (норма 7 ч):</span>
                  <strong className="text-slate-900">
                    {hoursPerManager} ч/смену ({loadPercent}%)
                  </strong>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${scenarioStatus.barClass}`}
                    style={{ width: `${Math.min(loadPercent, 100)}%` }}
                  />
                </div>
                <p className="text-xs leading-relaxed text-slate-600">{scenarioStatus.desc}</p>
              </div>
            </div>

            {/* Результаты расчёта по допущениям из ТЗ */}
            <div className="flex flex-col justify-between space-y-3 lg:col-span-6">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 p-3.5">
                  <div className="text-[11px] font-medium text-slate-500">
                    При графике 6/1 (по ТЗ)
                  </div>
                  <div className="mt-1 text-2xl font-bold text-slate-900">{staffAt6to1} чел.</div>
                  <div className="mt-0.5 text-[11px] text-slate-500">База: 8–9 чел. (48 ч/7 ч)</div>
                </div>
                <div className="rounded-xl border border-teal-200 bg-teal-50/50 p-3.5">
                  <div className="text-[11px] font-medium text-teal-800">Базовый штат 5/2</div>
                  <div className="mt-1 text-2xl font-bold text-teal-900">{staffAt5to2} чел.</div>
                  <div className="mt-0.5 text-[11px] text-teal-700">При 7 в смене → 10 чел.</div>
                </div>
                <div className="rounded-xl border border-indigo-200 bg-indigo-50/50 p-3.5">
                  <div className="text-[11px] font-medium text-indigo-800">
                    С резервом (+20%)
                  </div>
                  <div className="mt-1 text-2xl font-bold text-indigo-900">
                    {staffWithReserve} чел.
                  </div>
                  <div className="mt-0.5 text-[11px] text-indigo-700">
                    Отпуска, болезни, пики
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-600">
                <strong>Допущения расчёта:</strong> поток требует{' '}
                <strong>48 полезных часов в день</strong> (336 ч/нед), 1 штатный менеджер даёт{' '}
                <strong>7 ч</strong> за смену, отдел работает <strong>7 дней/нед</strong>. Расчётная
                потребность в смене — <strong>48 ÷ 7 = 6,86 (7 чел.)</strong>.
              </div>
            </div>
          </div>
        </section>

        {/* БЛОК 6: УПРАВЛЕНЧЕСКИЙ ВЫВОД + КНОПКА РЕКОМЕНДАЦИИ (ИНТЕРАКТИВ №4) */}
        <section className="rounded-2xl border border-slate-900 bg-slate-900 p-5 text-white shadow-sm sm:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-400">
                Блок 6 • Управленческий вывод
              </div>
              <h2 className="text-xl font-bold sm:text-2xl">
                Переходить на собственный отдел — гибридно и поэтапно
              </h2>
              <p className="text-sm leading-relaxed text-slate-300">
                Собирать ядро из <strong>8–10 штатных менеджеров</strong> со смещённым вечерним
                графиком (под 64% потока в 18:30–22:30) и SLA первого ответа до 15 минут. Аутсорс
                временно оставить только на 2-дневные пики запусков (420–690 лидов), пока штат не
                расширится до 12 человек.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsRecModalOpen(true)}
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-teal-400 md:w-auto"
            >
              Показать рекомендацию
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>

      {/* МОДАЛЬНОЕ ОКНО РЕКОМЕНДАЦИИ */}
      {isRecModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rec-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={() => setIsRecModalOpen(false)}
        >
          <div
            className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                  План действий для коммерческого директора
                </span>
                <h3 id="rec-modal-title" className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
                  Дорожная карта перехода на свой отдел
                </h3>
              </div>
              <button
                type="button"
                aria-label="Закрыть"
                onClick={() => setIsRecModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-sm text-slate-700">
              <div className="rounded-xl bg-teal-50 p-3.5 text-teal-950">
                <strong>Главный рычаг роста выручки:</strong> сократить медиану ответа с{' '}
                <strong>8 ч 40 мин</strong> до <strong>&lt;15 минут</strong> для горячих заявок
                (их конверсия в оплату 43% против 7% у тёплых).
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl border border-slate-200 p-3">
                  <div className="font-semibold text-slate-900">
                    Этап 1 (недели 1–3): Вечернее ядро (8–10 чел.)
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Нанять 8 чел. (при 6/1) или 10 чел. (при 5/2), чтобы держать 7 менеджеров в
                    смене. Сместить смену на 13:30–22:30 для перехвата 64% вечерних лидов без
                    автоответчиков.
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3">
                  <div className="font-semibold text-slate-900">
                    Этап 2 (недели 4–6): Приоритизация и резерв (до 12 чел.)
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Разделить очереди: горячие заявки (18–86/день) сразу уходят людям, тёплые
                    догреваются. Расширить штат до 12 чел. (резерв +20% на отпуска и болезни).
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 p-3">
                  <div className="font-semibold text-slate-900">
                    Этап 3: Полный отказ от постоянного аутсорса
                  </div>
                  <p className="mt-1 text-xs text-slate-600">
                    Аутсорс отключается от регулярного потока и используется точечно только как
                    подстраховка на 2-дневные вебинарные пики (420–690 контактов/день).
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex justify-end border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setIsRecModalOpen(false)}
                className="w-full rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800 sm:w-auto"
              >
                Понятно, закрыть
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
