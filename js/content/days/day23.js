export default {
  day: 23,
  topic: "New Year’s resolutions",
  title: {
    en: "New Year’s resolutions — promises to your future self",
    uk: "Новорічні рішення — обіцянки собі на рік уперед",
  },
  teaser: {
    en: "The year is almost over. What will you say about your plans, in English?",
    uk: "Рік майже добіг кінця. Що ти скажеш англійською про свої плани?",
  },
  minutes: 6,
  format: 'write',
  blocks: [
    {
      type: 'text',
      body: {
        en: "A **New Year’s resolution** is a promise you make to yourself for the new year: to exercise more, save money, learn something, or spend less time on your phone.\n\nIt is a tradition in many English-speaking countries. People make resolutions around 31 December or 1 January, and they love to joke that these promises last only until February.",
        uk: "**New Year’s resolution** — це обіцянка, яку ти даєш собі на новий рік: більше рухатися, заощаджувати, чогось навчитися або менше сидіти в телефоні.\n\nЦе традиція в багатьох англомовних країнах. Рішення ухвалюють близько 31 грудня чи 1 січня, а ще люблять жартувати, що ці обіцянки тримаються лише до лютого.",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "I’m going to **walk** for twenty minutes every day.",
          uk: "Я збираюся гуляти по двадцять хвилин щодня.",
          note: {
            en: "A plan you have already decided on.",
            uk: "Рішення вже ухвалено.",
          },
        },
        {
          en: "I’ve decided to **learn** to cook three new dishes.",
          uk: "Я вирішила навчитися готувати три нові страви.",
        },
        {
          en: "My goal is to **read** one book a month.",
          uk: "Моя мета — читати по одній книжці на місяць.",
          note: {
            en: "A bit more serious, nice in writing.",
            uk: "Трохи серйозніше, гарно звучить на письмі.",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "After these frames, use the **plain verb**: going to **walk**, decided to **learn**, goal is to **read**. Do not add -ing or -s.",
        uk: "Після цих зворотів став **початкову форму дієслова**: going to **walk**, decided to **learn**, goal is to **read**. Без -ing чи -s.",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "At midnight people often make promises with **will**: “This year I’ll answer emails on the same day, I promise!” It is a decision made on the spot. **Going to** sounds like a plan you have already thought about. To leave yourself a little room, add **try**: “I’m going to try to…”",
        uk: "Опівночі обіцянки часто дають із **will**: «This year I’ll answer emails on the same day, I promise!» Це рішення, ухвалене просто зараз. **Going to** звучить як план, обміркований заздалегідь. Щоб залишити собі трохи свободи, додай **try**: «I’m going to try to…»",
      },
    },
    {
      type: 'note',
      kind: 'culture',
      body: {
        en: "Three useful verbs: you **make** a resolution, and then you try to **stick to** it. If you give up, you **break** it. A common joke: “My resolution was to be more organised. I’m working on it.”",
        uk: "Три корисні дієслова: рішення ти **make** (ухвалюєш), а потім намагаєшся **stick to** (дотримуватися). Якщо здаєшся, ти його **break** (порушуєш). Поширений жарт: «My resolution was to be more organised. I’m working on it».",
      },
    },
    {
      type: 'write',
      id: 'resolutions',
      prompt: {
        en: "Write one or two resolutions for next year. A small, real promise is the best kind.",
        uk: "Напиши одну-дві обіцянки на наступний рік. Найкраща — маленька й справжня.",
      },
      starters: [
        "Next year I’m going to ",
        "I’ve decided to ",
        "My goal is to ",
      ],
      placeholder: {
        en: "Next year I’m going to…",
        uk: "Next year I’m going to…",
      },
    },
  ],
  takeaway: {
    en: "“I’m going to…”, “I’ve decided to…”, “My goal is to…” — three ways to promise yourself something.",
    uk: "«I’m going to…», «I’ve decided to…», «My goal is to…» — три способи щось собі пообіцяти.",
  },
};
