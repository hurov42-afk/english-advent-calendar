export default {
  day: 16,
  topic: "A piece of cake",
  title: {
    en: "A piece of cake, and five tasty relatives",
    uk: "A piece of cake та ще п’ять смачних родичів",
  },
  teaser: {
    en: "English loves to talk about food even when nobody is eating. Can you guess what these idioms mean?",
    uk: "Англійська обожнює говорити про їжу, навіть коли ніхто не їсть. Здогадаєшся, що означають ці вислови?",
  },
  minutes: 5,
  format: 'match',
  blocks: [
    {
      type: 'text',
      body: {
        en: "If something is **a piece of cake**, it is very easy. Eating a piece of cake needs no effort, so the idiom is a smile in itself.\n\nThere is a whole menu of food idioms like this. You will hear them in films, at work and at the table.",
        uk: "Якщо щось **a piece of cake** — воно дуже легке. З’їсти шматок торта не потребує зусиль, тож сам вислів — уже усмішка.\n\nТаких висловів про їжу ціле меню. Ти почуєш їх у фільмах, на роботі й за столом.",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "The test was a **piece of cake**.",
          uk: "Тест був простіший простого.",
        },
        {
          en: "— Can you fix this by Friday?\n— Sure. **Piece of cake**!",
          uk: "— Зможеш виправити це до п’ятниці?\n— Звісно. Раз плюнути!",
        },
        {
          en: "Don’t worry about the form. It’s a **piece of cake**.",
          uk: "Не переймайся цією анкетою. Там усе просто.",
        },
      ],
    },
    {
      type: 'match',
      id: 'foodidioms',
      prompt: {
        en: "Match each idiom with its meaning.",
        uk: "З’єднай кожен вислів з його значенням.",
      },
      pairs: [
        { left: "a piece of cake", right: "something very easy" },
        { left: "not my cup of tea", right: "not something I enjoy" },
        { left: "the icing on the cake", right: "a nice extra on top of something good" },
        { left: "in a nutshell", right: "in a few short words" },
        { left: "spill the beans", right: "tell a secret" },
        { left: "bring home the bacon", right: "earn the money for the family" },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "**It’s a piece of cake** = It’s very easy. Use it about a task or a job. “Is the new app hard to use?” — “No, it’s a piece of cake.”",
        uk: "**It’s a piece of cake** = Це дуже легко. Кажи так про завдання чи роботу. «Is the new app hard to use?» — «No, it’s a piece of cake».",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "One more from the same kitchen: **you can’t have your cake and eat it** means you can’t keep two good things that exclude each other. “You want a big flat in the centre and low rent? You can’t have your cake and eat it.” Americans often add **too** at the end.",
        uk: "Ще один вислів із тієї ж кухні: **you can’t have your cake and eat it** — не можна мати дві переваги, які одна одну виключають. Щось на кшталт «щоб і вовки ситі, і кози цілі». «You want a big flat in the centre and low rent? You can’t have your cake and eat it». Американці часто додають у кінці **too**.",
      },
    },
    {
      type: 'note',
      kind: 'culture',
      body: {
        en: "**Icing** is the usual British word, Americans often say **frosting**, but people say “the icing on the cake” on both sides of the ocean. **Not my cup of tea** sounds very British, and it is a polite way to say “I don’t like it”: “Horror films are not my cup of tea.”",
        uk: "**Icing** — звичне британське слово, американці часто кажуть **frosting**, але «the icing on the cake» кажуть по обидва боки океану. **Not my cup of tea** звучить дуже по-британськи й є ввічливим способом сказати «мені це не подобається»: «Horror films are not my cup of tea».",
      },
    },
    {
      type: 'note',
      kind: 'tip',
      body: {
        en: "Use idioms in small doses. One well-placed “piece of cake” sounds natural. Five in a row sounds like a joke book.",
        uk: "Вживай ідіоми порціями. Один доречний «piece of cake» звучить природно. П’ять поспіль — наче збірка жартів.",
      },
    },
  ],
  takeaway: {
    en: "“It’s a piece of cake” — and now you have a few tasty phrases to go with it.",
    uk: "«It’s a piece of cake» — а тепер у тебе є ще кілька смачних висловів на додачу.",
  },
};
