export default {
  day: 9,
  topic: "RUN",
  title: {
    en: "Not only legs: everything you can “run”",
    uk: "Не лише ногами: усе, що можна «run»",
  },
  teaser: {
    en: "You can run a shop, run out of milk and run into your teacher at the supermarket.",
    uk: "Можна run a shop, run out of milk і run into вчителя в супермаркеті.",
  },
  minutes: 5,
  format: 'match',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Run** is one of the busiest verbs in English. The basic picture is _something moves or keeps going_, and from that picture come business, programs, liquids and even meetings.\n\nSome phrases are not guessable from the words, so it is worth learning them as small pieces.",
        uk: "**Run** — одне з найзавантаженіших дієслів в англійській. Основний образ — _щось рухається або триває_, а звідти походять і бізнес, і програми, і рідини, і навіть зустрічі.\n\nДеякі фрази не вгадаєш за окремими словами, тож їх варто вчити цілими шматками.",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "My aunt **runs** a small bakery in Kyiv.",
          uk: "Моя тітка тримає невелику пекарню в Києві.",
          note: { en: "run = manage.", uk: "run = керувати." },
        },
        {
          en: "Oh no, we’ve **run out of** milk!",
          uk: "Ой, у нас скінчилося молоко!",
        },
        {
          en: "I **ran into** an old friend at the market.",
          uk: "Я випадково зустрів старого друга на ринку.",
          note: { en: "No plan, just luck. Also: bump into.", uk: "Без плану, просто випадок. Також: bump into." },
        },
      ],
    },
    {
      type: 'match',
      id: 'run-match',
      prompt: {
        en: "Match each phrase with its meaning.",
        uk: "З’єднай кожну фразу з її значенням.",
      },
      pairs: [
        { left: "run a business", right: "manage it" },
        { left: "run out of sugar", right: "have none left" },
        { left: "run a program", right: "start and use it on a computer" },
        { left: "run into someone", right: "meet by chance" },
        { left: "run late", right: "be behind schedule" },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Easy rule: if nobody is moving their legs, **run** usually means _work_ or _keep going_. “The old car still runs” = it still works.",
        uk: "Просте правило: якщо ніхто нікуди не біжить, **run** зазвичай означає _працювати_ або _тривати_. «The old car still runs» = стара машина ще на ходу.",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Compare: **run out of** milk (you are the person with none left), but “Our milk **has run out**” (the milk itself is finished). Also, **running late** often appears in messages: “Sorry, running late!”",
        uk: "Порівняй: **run out of** milk (закінчилося саме в тебе), але «Our milk **has run out**» (саме молоко скінчилося). А ще **running late** часто пишуть у повідомленнях: «Sorry, running late!»",
      },
    },
  ],
  takeaway: {
    en: "Run can mean manage, finish, start, meet by chance or be late: learn the whole phrase.",
    uk: "Run може значити керувати, закінчитися, запустити, випадково зустріти або запізнюватися: вчи фразу цілком.",
  },
};
