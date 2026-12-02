export default {
  day: 15,
  topic: "Never mind",
  title: {
    en: "“Never mind” — one phrase, two faces",
    uk: "«Never mind» — одна фраза, два обличчя",
  },
  teaser: {
    en: "Sometimes it means “forget it”. Sometimes it means “it’s OK”. How do you know which one you are hearing?",
    uk: "Іноді це «забудь». Іноді — «усе гаразд». Як зрозуміти, яке з двох ти чуєш?",
  },
  minutes: 5,
  format: 'reveal',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Never mind** has two main meanings.\n\n**1. “Forget it — it is not important.”** You start a question, then you change your mind, or you find the answer yourself.\n\n**2. “It’s OK, don’t worry.”** You say it to comfort someone who has apologised or made a small mistake.",
        uk: "**Never mind** має два основні значення.\n\n**1. «Забудь, це неважливо».** Ти починаєш питати, а тоді передумуєш або відповідь знаходиться сама.\n\n**2. «Нічого, не хвилюйся».** Так заспокоюють того, хто вибачається або зробив невелику помилку.",
      },
    },
    {
      type: 'reveal',
      prompt: {
        en: "Tap each card. What does “never mind” mean here?",
        uk: "Торкнися кожної картки. Що тут означає «never mind»?",
      },
      items: [
        {
          front: "“Can you pass the… oh, never mind, I found it.”",
          back: {
            en: "Forget my question. I don’t need it any more.",
            uk: "Забудь моє питання. Мені це вже не потрібно.",
          },
        },
        {
          front: "“Sorry I’m late!” — “Never mind, we’ve only just started.”",
          back: {
            en: "Don’t worry, it’s fine. A kind, calming reply.",
            uk: "Не хвилюйся, усе гаразд. Добра, заспокійлива відповідь.",
          },
        },
        {
          front: "“Never mind. I’ll do it myself.” (said with a sigh)",
          back: {
            en: "I’m annoyed. It means “you are not helping”, so the tone is cold.",
            uk: "Мене це дратує. Це означає «ти не допомагаєш», тож тон холодний.",
          },
        },
        {
          front: "“Never mind the mess — come in!”",
          back: {
            en: "Don’t pay attention to the mess. (Never mind + noun = ignore it, it doesn’t matter.)",
            uk: "Не зважай на безлад. (Never mind + іменник = не зважай, це неважливо.)",
          },
        },
      ],
    },
    {
      type: 'choice',
      id: 'which',
      prompt: {
        en: "Which meaning is it?",
        uk: "Яке це значення?",
      },
      items: [
        {
          context: {
            en: "“Oh no, I forgot the book at home!”\n“Never mind, you can bring it tomorrow.”",
            uk: "«Ой, я забув книжку вдома!»\n«Нічого, принесеш завтра».",
          },
          options: [
            {
              text: "Don’t worry, it’s OK.",
              correct: true,
              feedback: {
                en: "Yes. Someone feels bad about a small mistake, and “never mind” comforts them.",
                uk: "Так. Людині ніяково через дрібну помилку, і «never mind» її заспокоює.",
              },
            },
            {
              text: "Forget my question.",
              correct: false,
              feedback: {
                en: "Not here. Nobody asked a question. The speaker is calming a friend.",
                uk: "Не тут. Ніхто нічого не питав. Мовець заспокоює друга.",
              },
            },
          ],
        },
        {
          context: {
            en: "“What did you say?”\n“Oh, never mind. It wasn’t important.”",
            uk: "«Що ти сказав?»\n«А, нічого. Це було неважливо».",
          },
          options: [
            {
              text: "Don’t worry, it’s OK.",
              correct: false,
              feedback: {
                en: "A good guess, but nobody is apologising here. The speaker simply drops the subject.",
                uk: "Гарна здогадка, але ніхто тут не вибачається. Мовець просто закриває тему.",
              },
            },
            {
              text: "Forget it. It doesn’t matter.",
              correct: true,
              feedback: {
                en: "Exactly. The speaker drops the topic. The next sentence even says so.",
                uk: "Саме так. Мовець закриває тему. Наступне речення навіть це підтверджує.",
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
        en: "Here, **mind** means “be bothered”. So **never mind** is like “don’t be bothered”. Warm voice = “it’s OK”. Cold, short voice = “I’m annoyed”.",
        uk: "Тут **mind** означає «перейматися, зважати». Тож **never mind** — це наче «не переймайся». Теплий голос = «усе гаразд». Холодний, різкий голос = «мене це дратує».",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Careful with the playful cousin **Never you mind!** It means “That’s none of your business!” Said with a smile, it is a joke. Said seriously, it ends the conversation.",
        uk: "Обережно з грайливим родичем **Never you mind!** Це «Не твоя справа!». З усмішкою — жарт. Серйозно — розмову закінчено.",
      },
    },
  ],
  takeaway: {
    en: "“Never mind” = “forget it” or “it’s OK”. Your tone, and the situation, tell you which.",
    uk: "«Never mind» = «забудь» або «усе гаразд». Тон і ситуація підкажуть, яке з двох.",
  },
};
