export default {
  day: 14,
  topic: "Look forward to",
  title: {
    en: "“I look forward to…” — the sneaky little “to”",
    uk: "«I look forward to…» — підступне маленьке «to»",
  },
  teaser: {
    en: "You are excited about a visit. After “look forward to”, do you say see or seeing?",
    uk: "Ти радієш майбутньому візиту. Що після «look forward to»: see чи seeing?",
  },
  minutes: 5,
  format: 'discover',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Look forward to** means “to feel happy and excited about something that will happen.” The surprise is the word **to**. Here it is a _preposition_, not the start of an infinitive.\n\nAfter a preposition we use a **noun** or an **-ing form**: look forward to **the weekend**, look forward to **seeing** you. Not “look forward to see”.",
        uk: "**Look forward to** означає «з радістю чекати на щось, що має статися». Несподіванка — слово **to**. Тут це _прийменник_, а не початок інфінітива.\n\nПісля прийменника ставимо **іменник** або **форму на -ing**: look forward to **the weekend**, look forward to **seeing** you. Але не «look forward to see».",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "I’m really **looking forward to** the weekend.",
          uk: "Я дуже чекаю на вихідні.",
        },
        {
          en: "We’re **looking forward to meeting** your family.",
          uk: "Ми з нетерпінням чекаємо на знайомство з твоєю родиною.",
        },
        {
          en: "After this long walk, I’m **looking forward to** a cup of hot chocolate.",
          uk: "Після цієї довгої прогулянки я вже мрію про чашку гарячого шоколаду.",
        },
      ],
    },
    {
      type: 'gap',
      id: 'ing',
      prompt: {
        en: "Choose the correct form.",
        uk: "Обери правильну форму.",
      },
      items: [
        {
          text: "Can’t wait for Friday! I’m looking forward to ___ you.",
          uk: "Не можу дочекатися п’ятниці! Я чекаю на зустріч із тобою.",
          options: ["see", "seeing"],
          answer: "seeing",
          feedback: {
            en: "Yes: “to” is a preposition here, so we need -ing: looking forward to seeing you.",
            uk: "Так: «to» тут прийменник, тому потрібне -ing: looking forward to seeing you.",
          },
        },
        {
          text: "Thank you for your message. I look forward to ___ from you soon.",
          uk: "Дякую за повідомлення. Сподіваюся скоро отримати від вас відповідь.",
          options: ["hear", "hearing"],
          answer: "hearing",
          feedback: {
            en: "Right. “I look forward to hearing from you” is a classic closing line.",
            uk: "Правильно. «I look forward to hearing from you» — класичне завершення листа.",
          },
        },
        {
          text: "We’re looking forward to ___ your new flat.",
          uk: "Ми з нетерпінням чекаємо, коли прийдемо подивитися твою нову квартиру.",
          options: ["visit", "visiting"],
          answer: "visiting",
          feedback: {
            en: "Exactly. Again “to” is followed by -ing. (A noun works too: “looking forward to the visit”.)",
            uk: "Саме так. І знову після «to» йде -ing. (Іменник теж підходить: «looking forward to the visit».)",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "**Look forward to** = wait happily for something. After it, put an event (**the holidays**) or a verb with **-ing** (**going**, **seeing**).",
        uk: "**Look forward to** = з радістю чекати на щось. Після цього вислову став подію (**the holidays**) або дієслово з **-ing** (**going**, **seeing**).",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      title: {
        en: "A quick test",
        uk: "Швидка перевірка",
      },
      body: {
        en: "Try replacing the ending with **it**: “I look forward to **it**.” It works, so “to” is a preposition and we need a noun or -ing. Compare “I want to see you”: “I want to it” is impossible, because there “to” belongs to the verb.",
        uk: "Спробуй замінити закінчення на **it**: «I look forward to **it**». Працює, отже «to» — прийменник, і потрібен іменник або -ing. Порівняй: у «I want to see you» так не вийде, бо там «to» належить до дієслова.",
      },
    },
    {
      type: 'note',
      kind: 'tip',
      title: {
        en: "Closings for messages",
        uk: "Закінчення для повідомлень",
      },
      body: {
        en: "**Formal:** “I look forward to hearing from you.” / “We look forward to welcoming you.”\n**Friendly:** “Can’t wait to see you!” / “Speak soon!”\n\nWatch out: **can’t wait to** is followed by a plain verb (“Can’t wait to see you”). But **look forward to** takes -ing.",
        uk: "**Офіційно:** «I look forward to hearing from you». / «We look forward to welcoming you».\n**По-дружньому:** «Can’t wait to see you!» / «Speak soon!»\n\nУвага: після **can’t wait to** іде звичайне дієслово («Can’t wait to see you»). А от **look forward to** вимагає -ing.",
      },
    },
  ],
  takeaway: {
    en: "Look forward to + noun or -ing: “I’m looking forward to seeing you.”",
    uk: "Look forward to + іменник або -ing: «I’m looking forward to seeing you».",
  },
};
