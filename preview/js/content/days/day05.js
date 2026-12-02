export default {
  day: 5,
  topic: "Fun vs funny",
  title: {
    en: "The party was funny? Oh no… (fun vs funny)",
    uk: "«The party was funny»? Ой… (fun vs funny)",
  },
  teaser: {
    en: "Two words that look like twins but describe very different evenings.",
    uk: "Два слова, схожі як близнюки, але вони описують зовсім різні вечори.",
  },
  minutes: 5,
  format: 'compare',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Fun** is about enjoying yourself. **Funny** is about something that makes you laugh. A film can be fun without being funny, and a joke can be funny without being fun for everybody.\n\nThere is a surprise too: **funny** can also mean **strange**. “That’s funny” sometimes means “That’s odd.”",
        uk: "**Fun** — це про задоволення, яке ти отримуєш. **Funny** — про те, що змушує сміятися. Фільм може бути fun, але не funny, а жарт — funny, але не fun для всіх.\n\nЄ й сюрприз: **funny** може означати ще й **дивний**. «That’s funny» іноді значить «Це дивно».",
      },
    },
    {
      type: 'compare',
      items: [
        {
          term: "fun",
          gist: { en: "enjoyable, pleasant to do. Also a noun: “have fun”.", uk: "веселий, приємний (про заняття, вечір, поїздку). Також іменник: «have fun»." },
          example: { en: "Ice skating with friends was so **fun**!", uk: "Кататися на ковзанах із друзями було так весело!" },
        },
        {
          term: "funny (ha-ha)",
          gist: { en: "makes you laugh.", uk: "смішний, викликає сміх." },
          example: { en: "My uncle told a really **funny** story about a goose.", uk: "Мій дядько розповів дуже смішну історію про гуся." },
        },
        {
          term: "funny (strange)",
          gist: { en: "odd, a bit suspicious or hard to explain.", uk: "дивний, трохи підозрілий чи важко пояснити." },
          example: { en: "The milk tastes **funny**. Don’t drink it.", uk: "Молоко має дивний смак. Не пий його." },
        },
      ],
    },
    {
      type: 'gap',
      id: 'fun-funny',
      prompt: {
        en: "Choose the word that fits.",
        uk: "Обери слово, яке підходить.",
      },
      items: [
        {
          text: "We played board games all night. It was so ___!",
          uk: "Ми цілу ніч грали в настільні ігри. Було так весело!",
          options: ["fun", "funny"],
          answer: "fun",
          feedback: {
            en: "Yes: you enjoyed the evening. Nobody needs to be laughing for it to be “fun”.",
            uk: "Так: тобі сподобався вечір. Щоб було «fun», сміятися не обов’язково.",
          },
        },
        {
          text: "That comedian is so ___ that I cried with laughter.",
          uk: "Цей комік такий смішний, що я плакала від сміху.",
          options: ["fun", "funny"],
          answer: "funny",
          feedback: {
            en: "Right: he makes you laugh, so he is “funny”.",
            uk: "Правильно: він змушує сміятися, тож він «funny».",
          },
        },
        {
          text: "It’s ___ — I left my keys here five minutes ago, and now they’re gone.",
          uk: "Дивно: п’ять хвилин тому я залишив тут ключі, а тепер їх немає.",
          options: ["fun", "funny"],
          answer: "funny",
          feedback: {
            en: "Exactly. Here “funny” means “strange”, and nobody is laughing.",
            uk: "Саме так. Тут «funny» означає «дивний», і ніхто не сміється.",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Short memory trick: **fun** = you feel good. **Funny** = you laugh (or you feel something is weird). “How was the party?” → “It was fun!” is the safe answer.",
        uk: "Коротка підказка: **fun** = тобі добре. **Funny** = ти смієшся (або відчуваєш, що щось не так). «How was the party?» → «It was fun!» — безпечна відповідь.",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "**Fun** began as a noun, so the safe forms are **more fun** and **the most fun**: “The second evening was even more fun.” You will hear “funner” and “funnest” in casual American speech, but avoid them in writing. And if you want to sound warm and natural, **It was a lot of fun** never goes wrong.",
        uk: "Спочатку **fun** був іменником, тож безпечні форми порівняння — **more fun** і **the most fun**: «The second evening was even more fun». «Funner» і «funnest» можна почути в невимушеній американській розмові, але на письмі їх краще уникати. А якщо хочеш звучати тепло й природно, **It was a lot of fun** завжди спрацює.",
      },
    },
  ],
  takeaway: {
    en: "Fun = enjoyable. Funny = makes you laugh, or seems strange.",
    uk: "Fun — приємний. Funny — смішний або дивний.",
  },
};
