export default {
  day: 10,
  topic: "I'm afraid",
  title: {
    en: "“I’m afraid…” and you are not scared at all",
    uk: "«I’m afraid…», а ти зовсім не боїшся",
  },
  teaser: {
    en: "The shop assistant says “I’m afraid we’re closed.” Is she frightened of you?",
    uk: "Продавчиня каже «I’m afraid we’re closed». Невже вона тебе боїться?",
  },
  minutes: 5,
  format: 'choose',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**I’m afraid…** is a polite way to give bad or disappointing news. It means “I’m sorry to say…”. There is no fear at all: it simply softens the message.\n\nCompare: “We’re closed” (flat) and **“I’m afraid we’re closed”** (kind and professional).",
        uk: "**I’m afraid…** — ввічливий спосіб повідомити погану чи невтішну новину. Це означає «На жаль, мушу сказати…». Жодного страху тут немає: фраза просто пом’якшує повідомлення.\n\nПорівняй: «We’re closed» (сухо) і **«I’m afraid we’re closed»** (ввічливо й професійно).",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "**I’m afraid** the doctor is not available today.",
          uk: "На жаль, лікаря сьогодні немає.",
        },
        {
          en: "**I’m afraid** I can’t come to the party. I have to work.",
          uk: "Боюся, я не зможу прийти на вечірку. Мені треба працювати.",
        },
        {
          en: "**I’m afraid** there’s been a mistake with your order.",
          uk: "На жаль, у вашому замовленні сталася помилка.",
        },
      ],
    },
    {
      type: 'choice',
      id: 'soften',
      prompt: {
        en: "Which reply is the softest and most polite?",
        uk: "Яка відповідь найм’якша й найввічливіша?",
      },
      items: [
        {
          context: {
            en: "A customer asks for a coat that is sold out.",
            uk: "Покупець питає про пальто, яке розпродано.",
          },
          options: [
            {
              text: "No, we don’t have it.",
              correct: false,
              feedback: {
                en: "Clear, but a little cold. The customer may feel dismissed.",
                uk: "Зрозуміло, але трохи холодно. Покупець може відчути себе відкинутим.",
              },
            },
            {
              text: "I’m afraid we’ve sold out of that one.",
              correct: true,
              feedback: {
                en: "Yes! The same news, but wrapped in politeness.",
                uk: "Так! Та сама новина, але загорнута у ввічливість.",
              },
            },
            {
              text: "I’m afraid of you, sorry.",
              correct: false,
              feedback: {
                en: "A funny idea! But here “afraid” means “sorry to say”, not scared.",
                uk: "Смішна ідея! Але тут «afraid» означає «на жаль», а не «боюся».",
              },
            },
          ],
        },
        {
          context: {
            en: "A colleague asks, “Is the meeting still at four?” It has moved to five.",
            uk: "Колега питає: «Зустріч усе ще о четвертій?» Її перенесли на п’яту.",
          },
          options: [
            {
              text: "I’m afraid it’s been moved to five.",
              correct: true,
              feedback: {
                en: "Perfect: short, polite and clear.",
                uk: "Чудово: коротко, ввічливо й зрозуміло.",
              },
            },
            {
              text: "No, five. Didn’t you read the email?",
              correct: false,
              feedback: {
                en: "It may sound sharp, as if the colleague did something wrong. A softer start helps.",
                uk: "Це може прозвучати різко, ніби колега в чомусь винен. М’якший початок допомагає.",
              },
            },
          ],
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "**I’m afraid** at the start of a sentence = “sorry, but…”: bad news, said kindly. Real fear usually needs **of**: “I’m afraid of big dogs.”",
        uk: "**I’m afraid** на початку речення = «на жаль»: погана новина, сказана м’яко. Справжній страх зазвичай потребує **of**: «I’m afraid of big dogs».",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      title: { en: "I’m afraid so / not", uk: "I’m afraid so / not" },
      body: {
        en: "As a short answer, **I’m afraid so** means “Yes, unfortunately” and **I’m afraid not** means “No, unfortunately”. — “Is the train delayed?” — “I’m afraid so.” — “Are there any tickets left?” — “I’m afraid not.”",
        uk: "Як коротка відповідь, **I’m afraid so** означає «На жаль, так», а **I’m afraid not** — «На жаль, ні». — «Is the train delayed?» — «I’m afraid so.» — «Are there any tickets left?» — «I’m afraid not.»",
      },
    },
  ],
  takeaway: {
    en: "“I’m afraid…” is not fear: it is a polite way to say “sorry, but…”.",
    uk: "«I’m afraid…» — це не страх, а ввічливий спосіб сказати «на жаль…».",
  },
};
