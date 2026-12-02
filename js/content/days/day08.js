export default {
  day: 8,
  topic: "In time vs on time",
  title: {
    en: "Early or punctual? One little word changes the plan",
    uk: "Завчасно чи вчасно? Одне слово змінює план",
  },
  teaser: {
    en: "“I arrived in time” and “I arrived on time” are both correct. Not the same, though.",
    uk: "«I arrived in time» і «I arrived on time» — обидва правильні. Але не однакові.",
  },
  minutes: 5,
  format: 'compare',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**On time** means at the planned time, not late: the train leaves at 9:00 and leaves at 9:00.\n\n**In time** means early enough to do something or to avoid a problem. It is usually followed by **for** or **to**: in time for dinner, in time to catch the bus.",
        uk: "**On time** означає в запланований час, без запізнення: потяг має відправитися о 9:00 — і відправляється о 9:00.\n\n**In time** означає досить завчасно, щоб устигнути щось зробити чи уникнути проблеми. Далі зазвичай ідуть **for** або **to**: in time for dinner, in time to catch the bus.",
      },
    },
    {
      type: 'compare',
      items: [
        {
          term: "on time",
          gist: { en: "punctual, exactly as planned.", uk: "точно, як заплановано." },
          example: { en: "The meeting started **on time**.", uk: "Зустріч почалася вчасно." },
        },
        {
          term: "in time (for / to)",
          gist: { en: "early enough to catch or do something.", uk: "досить рано, щоб устигнути." },
          example: { en: "We got to the station **in time** to catch the last train.", uk: "Ми дісталися станції якраз вчасно, щоб устигнути на останній потяг." },
        },
        {
          term: "just in time",
          gist: { en: "only just in time, at the last possible moment.", uk: "ледь-ледь устигнути, в останню мить." },
          example: { en: "She finished wrapping the presents **just in time**.", uk: "Вона запакувала подарунки буквально в останню мить." },
        },
      ],
    },
    {
      type: 'gap',
      id: 'in-on',
      prompt: {
        en: "Choose “in time” or “on time”.",
        uk: "Обери «in time» чи «on time».",
      },
      items: [
        {
          text: "The bus was ___, so we left the stop at exactly 8:15.",
          uk: "Автобус був точно за розкладом, тож ми відійшли від зупинки рівно о 8:15.",
          options: ["in time", "on time"],
          answer: "on time",
          feedback: {
            en: "Yes: it came exactly as planned, so “on time”.",
            uk: "Так: він приїхав точно за планом, тому «on time».",
          },
        },
        {
          text: "We reached the cinema just ___ for the start of the film.",
          uk: "Ми дісталися кінотеатру якраз перед початком фільму.",
          options: ["in time", "on time"],
          answer: "in time",
          feedback: {
            en: "Right: “in time for” + something we wanted to catch.",
            uk: "Правильно: «in time for» + те, на що ми хотіли встигнути.",
          },
        },
        {
          text: "Will the parcel arrive ___ for Christmas?",
          uk: "Посилка встигне прийти до Різдва?",
          options: ["in time", "on time"],
          answer: "in time",
          feedback: {
            en: "Exactly: you worry about being early enough for an event, so “in time for”.",
            uk: "Саме так: ти хвилюєшся, чи встигне вона до події, тож «in time for».",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Think: **on time** = on the clock, exactly. **In time** = not too late for something.",
        uk: "Запам’ятай: **on time** = за годинником, точно. **In time** = не надто пізно для чогось.",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Two look-alikes to watch: **in no time** means “very quickly” (“Don’t worry, the soup will be ready in no time”), not “too late”. And **in good time**, especially in British English, means “early, with time to spare”: “Get to the airport in good time.”",
        uk: "Два схожі вирази, з якими варто бути уважнішими: **in no time** означає «дуже швидко» («Don’t worry, the soup will be ready in no time»), а зовсім не «запізно». А **in good time**, особливо в британській англійській, означає «заздалегідь, із запасом часу»: «Get to the airport in good time».",
      },
    },
  ],
  takeaway: {
    en: "On time = at the planned time. In time (for) = early enough to catch something.",
    uk: "On time — у призначений час. In time (for) — досить рано, щоб устигнути.",
  },
};
