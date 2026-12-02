export default {
  day: 11,
  topic: "It's up to you",
  title: {
    en: "“It’s up to you”: handing someone the steering wheel",
    uk: "«It’s up to you»: віддати комусь кермо",
  },
  teaser: {
    en: "Pizza or pasta? You don’t mind. How do you politely let your friend decide?",
    uk: "Піца чи паста? Тобі байдуже. Як ввічливо дозволити другові вирішувати?",
  },
  minutes: 5,
  format: 'dialogue',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**It’s up to you** means “You decide; I’m happy with either.” It gives the other person the choice and often shows that you are flexible and kind.\n\nDo not confuse it with **It depends on you**, which means your actions or qualities will affect the result: “Our success depends on you.”",
        uk: "**It’s up to you** означає «Вирішуй ти, мені підійде будь-що». Фраза дає іншій людині право вибору й часто показує, що ти легко йдеш назустріч.\n\nНе плутай її з **It depends on you**: це означає, що результат залежить від твоїх дій чи якостей: «Our success depends on you.»",
      },
    },
    {
      type: 'dialogue',
      setting: {
        en: "Two friends decide how to spend Saturday.",
        uk: "Двоє друзів вирішують, як провести суботу.",
      },
      lines: [
        { who: "Nina", en: "Shall we go skating or stay in with hot chocolate?", uk: "Підемо кататися чи залишимося вдома з гарячим шоколадом?" },
        { who: "Max", en: "Hmm, I’m happy either way. It’s up to you.", uk: "Гм, мені однаково. Вирішуй ти." },
        { who: "Nina", en: "Then let’s stay in. My feet are still cold from yesterday!", uk: "Тоді залишаймося вдома. Мої ноги ще не відтанули від учора!" },
      ],
    },
    {
      type: 'order',
      id: 'rebuild',
      prompt: {
        en: "Put the mini-dialogue in the right order.",
        uk: "Розстав міні-діалог у правильному порядку.",
      },
      lines: [
        { who: "Sam", en: "Where should we have dinner?", uk: "Де повечеряємо?" },
        { who: "Lily", en: "I don’t mind. It’s up to you.", uk: "Мені байдуже. Вирішуй ти." },
        { who: "Sam", en: "Really? Then let’s try the new Thai place.", uk: "Справді? Тоді спробуймо новий тайський ресторан." },
        { who: "Lily", en: "Sounds great!", uk: "Чудово!" },
      ],
    },
    {
      type: 'examples',
      items: [
        {
          en: "— Which film shall we watch?\n— **Your call.**",
          uk: "— Який фільм дивитимемося?\n— Тобі вирішувати.",
          note: { en: "Short and informal.", uk: "Коротко й неформально." },
        },
        {
          en: "— Tea or coffee?\n— **Whatever you prefer.**",
          uk: "— Чай чи кава?\n— Як тобі більше подобається.",
        },
        {
          en: "— Shall we sit inside or outside?\n— **I’m easy.**",
          uk: "— Сядемо всередині чи надворі?\n— Мені все одно.",
          note: { en: "Informal, mainly British: “I don’t mind either way.”", uk: "Розмовне, переважно британське: «Мені однаково»." },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "**It’s up to you** = “You choose.” In a quick message, **Up to you!** is enough: “Pizza or sushi?” — “Up to you!”",
        uk: "**It’s up to you** = «Вирішуй ти». У швидкому повідомленні досить написати **Up to you!**: «Pizza or sushi?» — «Up to you!»",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Add **to + verb**, and the meaning moves from choice to duty: “It’s up to you **to** book the table” = it’s your job. At work, **It’s not up to me** is a polite way to say “I can’t decide this”: “Sorry, it’s not up to me. You’ll have to ask the manager.”",
        uk: "Додай **to + дієслово** — і вибір перетворюється на обов’язок: «It’s up to you **to** book the table» = це твоє завдання. На роботі **It’s not up to me** — ввічливий спосіб сказати «Це не мені вирішувати»: «Sorry, it’s not up to me. You’ll have to ask the manager».",
      },
    },
    {
      type: 'note',
      kind: 'tip',
      body: {
        en: "Tone matters. Said with a smile, “It’s up to you” is generous. Said with a sigh, it can sound like “I don’t care”. Add a small reason or a preference: “It’s up to you, but I’d love pasta.”",
        uk: "Тон має значення. Із усмішкою «It’s up to you» звучить щедро. Зі зітханням може прозвучати як «мені байдуже». Додай невелику причину чи уподобання: «It’s up to you, but I’d love pasta.»",
      },
    },
  ],
  takeaway: {
    en: "“It’s up to you” gives the choice away; “It depends on you” is a different idea.",
    uk: "«It’s up to you» віддає вибір іншому; «It depends on you» — це вже інша думка.",
  },
};
