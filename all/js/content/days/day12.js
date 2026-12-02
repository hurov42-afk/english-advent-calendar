export default {
  day: 12,
  topic: "Yet, already, still",
  title: {
    en: "Are we there yet? Three small words about waiting",
    uk: "Ми ще не приїхали? Три малі слова про очікування",
  },
  teaser: {
    en: "Yet, already and still sound similar, but each one has its own feeling about time.",
    uk: "Yet, already і still схожі, але кожне має своє відчуття часу.",
  },
  minutes: 6,
  format: 'compare',
  blocks: [
    {
      type: 'text',
      body: {
        en: "All three words talk about something that is expected, finished or continuing. They carry a feeling too: **yet** looks forward, **already** is a pleasant (or surprising) “earlier than expected”, and **still** says “it continues”.\n\nThink of the weeks before the holidays: “Have you bought the presents **yet**?”, “I’ve **already** wrapped them!”, “I’m **still** looking for a card.”",
        uk: "Усі три слова говорять про те, що очікується, завершилося або триває. У них є й емоція: **yet** дивиться вперед, **already** — приємне (чи дивне) «раніше, ніж чекали», а **still** каже «це триває».\n\nПодумай про тижні перед святами: «Have you bought the presents **yet**?», «I’ve **already** wrapped them!», «I’m **still** looking for a card.»",
      },
    },
    {
      type: 'compare',
      items: [
        {
          term: "yet",
          gist: { en: "until now: in questions and negatives. Often at the end.", uk: "досі, до цього моменту: у питаннях і запереченнях. Часто в кінці." },
          example: { en: "I haven’t finished my homework **yet**.", uk: "Я ще не закінчив домашнє завдання." },
        },
        {
          term: "already",
          gist: { en: "sooner than expected, or done before now.", uk: "раніше, ніж очікувалося, або вже зроблено." },
          example: { en: "It’s **already** dark at four o’clock!", uk: "Уже темно о четвертій!" },
        },
        {
          term: "still",
          gist: { en: "continuing, not changed or finished.", uk: "триває, не змінилося чи не закінчилося." },
          example: { en: "She’s **still** waiting for the bus.", uk: "Вона все ще чекає на автобус." },
        },
      ],
    },
    {
      type: 'gap',
      id: 'yet-already-still',
      prompt: {
        en: "Choose the best word.",
        uk: "Обери найкраще слово.",
      },
      items: [
        {
          text: "The snow hasn’t stopped ___.",
          uk: "Сніг досі не припинився.",
          options: ["yet", "already", "still"],
          answer: "yet",
          feedback: {
            en: "Yes: in a negative sentence about something you expect, “yet” goes at the end.",
            uk: "Так: у запереченні про те, чого ми очікуємо, «yet» стоїть у кінці.",
          },
        },
        {
          text: "I’ve ___ eaten, thanks. I had soup at home.",
          uk: "Я вже поїв, дякую. Я їв суп удома.",
          options: ["yet", "already", "still"],
          answer: "already",
          feedback: {
            en: "Right: the action is done, so “already”.",
            uk: "Правильно: дію завершено, тож «already».",
          },
        },
        {
          text: "It’s midnight and the neighbours are ___ singing carols.",
          uk: "Північ, а сусіди все ще співають колядки.",
          options: ["yet", "already", "still"],
          answer: "still",
          feedback: {
            en: "Yes: the singing continues, so “still”.",
            uk: "Так: спів триває, тому «still».",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Easy rule: **already** = yes, done. **Yet** = not done, or a question. **Still** = it hasn’t stopped. “Is the cake ready yet?” — “Not yet!”",
        uk: "Просте правило: **already** = так, уже зроблено. **Yet** = ще не зроблено, або питання. **Still** = досі триває. «Is the cake ready yet?» — «Not yet!»",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Position helps. **Still** usually goes before the main verb (“He still lives here”), but after “be” (“He is still here”). **Yet** is usually at the end. **Already** can be in the middle or at the end for surprise: “You’re here already?”",
        uk: "Допомагає місце в реченні. **Still** зазвичай стоїть перед основним дієсловом («He still lives here»), але після «be» («He is still here»). **Yet** найчастіше в кінці. **Already** може бути всередині або в кінці для здивування: «You’re here already?»",
      },
    },
  ],
  takeaway: {
    en: "Yet = not until now, already = sooner or done, still = continuing.",
    uk: "Yet — досі ні, already — вже або раніше, still — триває.",
  },
};
