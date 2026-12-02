export default {
  day: 17,
  topic: "I mean / I guess",
  title: {
    en: "“I mean…” and “I guess…” — the small words that make you sound real",
    uk: "«I mean…» та «I guess…» — маленькі слова, від яких мова звучить живою",
  },
  teaser: {
    en: "Native speakers rarely say things in a straight line. Listen for the little words in between.",
    uk: "Носії рідко говорять гладко, як у підручнику. Прислухайся до маленьких слів між фразами.",
  },
  minutes: 6,
  format: 'dialogue',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**I mean…** helps you explain or correct what you just said: “Let me say it more clearly.”\n\n**I guess…** makes your answer softer and less sure: “probably”, “I think so”, or “OK, why not”. Neither one is really about “meaning” or “guessing”. They are the small bridges of spoken English.",
        uk: "**I mean…** допомагає пояснити або уточнити сказане: «Скажу ясніше».\n\n**I guess…** робить відповідь м’якшою й менш упевненою: «мабуть», «гадаю, так» або «ну гаразд, чому б ні». Жодне з них насправді не про «значення» чи «вгадування». Це маленькі містки живої мови.",
      },
    },
    {
      type: 'dialogue',
      setting: {
        en: "Two friends plan a cold Saturday.",
        uk: "Двоє друзів планують холодну суботу.",
      },
      lines: [
        {
          who: "Mia",
          en: "So, what do you want to do on Saturday?",
          uk: "То що хочеш робити в суботу?",
        },
        {
          who: "Tom",
          en: "I guess we could see a film? I mean, it’s too cold for the park.",
          uk: "Ну, можна б піти в кіно? Просто в парку надто холодно.",
        },
        {
          who: "Mia",
          en: "Yeah, I guess. Or, I mean, we could just stay in and cook.",
          uk: "Ага, мабуть. Або, ну, можемо просто лишитися вдома й приготувати щось.",
        },
        {
          who: "Tom",
          en: "Ooh, that works. I mean, I love cooking. Well, eating, mostly.",
          uk: "О, це гарна ідея. Я ж люблю готувати. Ну, точніше, їсти.",
        },
        {
          who: "Mia",
          en: "Ha! OK, deal.",
          uk: "Ха! Добре, домовились.",
        },
      ],
    },
    {
      type: 'gap',
      id: 'smallwords',
      prompt: {
        en: "Choose the small word that fits best.",
        uk: "Обери маленьке слово, яке пасує найкраще.",
      },
      items: [
        {
          text: "— Are you coming to the party?\n— ___ so, but I’m not sure yet.",
          uk: "— Ти прийдеш на вечірку?\n— Мабуть, так, але ще не знаю напевно.",
          options: ["I guess", "I mean"],
          answer: "I guess",
          feedback: {
            en: "Yes. “I guess so” = “probably”, and the next words show you are not sure.",
            uk: "Так. «I guess so» = «мабуть», а наступні слова показують, що відповідь ще не остаточна.",
          },
        },
        {
          text: "Sorry, that came out wrong. ___, I love your cooking!",
          uk: "Вибач, вийшло недоладно. Мені дуже смакує, як ти готуєш!",
          options: ["I guess", "I mean"],
          answer: "I mean",
          feedback: {
            en: "Exactly. “I mean” corrects or clarifies what you said before.",
            uk: "Саме так. «I mean» виправляє або уточнює сказане раніше.",
          },
        },
        {
          text: "— Do you want pizza?\n— ___. I don’t really mind.",
          uk: "— Хочеш піцу?\n— Та можна. Мені, власне, байдуже.",
          options: ["I guess", "I mean"],
          answer: "I guess",
          feedback: {
            en: "Yes. “I guess” gives a relaxed, not-very-excited “OK”.",
            uk: "Так. «I guess» дає невимушене, не надто захоплене «ну гаразд».",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Simple idea: **I guess** = I am not 100% sure. **I mean** = let me explain better. They usually come at the _start_ of a sentence, but “I guess” can also stand alone: “Yeah, I guess.”",
        uk: "Проста думка: **I guess** = не на всі сто відсотків. **I mean** = дай поясню краще. Зазвичай вони стоять на _початку_ речення, але «I guess» може бути й окремою відповіддю: «Yeah, I guess».",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Careful with the tone. A short “I guess.” with a flat voice can sound unenthusiastic, even a bit sad. If you are happy about the plan, skip it and just say so: “Oh, that sounds fun!” Other little words of the same family: **you know**, **kind of**, **sort of**.",
        uk: "Стеж за тоном. Коротке «I guess.» рівним голосом може звучати без ентузіазму, навіть трохи сумно. Якщо план тобі подобається, обійдися без нього й скажи прямо: «Oh, that sounds fun!» Інші маленькі слова з цієї родини: **you know**, **kind of**, **sort of**.",
      },
    },
  ],
  takeaway: {
    en: "“I guess” softens an answer, “I mean” clarifies it. Both make your English sound relaxed.",
    uk: "«I guess» пом’якшує відповідь, «I mean» уточнює її. Обидва роблять твою англійську невимушеною.",
  },
};
