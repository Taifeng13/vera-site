// Single source of site facts. Never hard-code these in pages.

export const site = {
  name: 'Вера Сенкевич',
  professions: ['Психолог', 'Коуч', 'Бизнес-тренер', 'Фасилитатор'],
  telegram: 'https://t.me/Vera_Senkevich',
  email: 'verunchiks@mail.ru',
  phone: '+79031541950',
  phoneHref: 'tel:+79031541950',
  copyright: '© 2012–2026 Вера Сенкевич',
} as const;

export interface NavItem {
  label: string;
  href?: string;
  children?: { label: string; href: string }[];
}

export const mainNav: NavItem[] = [
  { label: 'Главная', href: '/index.html' },
  {
    label: 'Психотерапия',
    children: [
      { label: 'Индивидуальная', href: '/individual-therapy.html' },
      { label: 'Групповая', href: '/group-therapy.html' },
      { label: 'Коучинг', href: '/coaching.html' },
    ],
  },
  {
    label: 'Мероприятия',
    children: [
      { label: 'Мастерские', href: '/masterclasses.html' },
      { label: 'Онлайн мероприятия', href: '/events.html' },
      { label: 'Тренинги', href: '/trainings.html' },
      { label: 'Индивидуальная разработка', href: '/individual-development.html' },
    ],
  },
  { label: 'Как я работаю', href: '/how-i-work.html' },
  { label: 'Контакты', href: '/contacts.html' },
];

export const footerNav: { label: string; href: string }[] = [
  { label: 'Главная', href: '/index.html' },
  { label: 'Запись', href: '/form.html' },
  { label: 'Задать вопрос', href: site.telegram },
  { label: 'Контакты', href: '/contacts.html' },
  { label: 'Отзывы', href: '/rewe.html' },
];

// Services in the application form select (src/pages/form.astro).
export const formServices = [
  { value: 'individual', label: 'Индивидуальная терапия' },
  { value: 'group', label: 'Групповая терапия' },
  { value: 'coaching', label: 'Коучинг' },
  { value: 'masterclass', label: 'Мастерская' },
  { value: 'online', label: 'Онлайн мероприятие' },
  { value: 'training', label: 'Тренинг' },
  { value: 'request', label: 'Индивидуальный запрос / разработка' },
] as const;
