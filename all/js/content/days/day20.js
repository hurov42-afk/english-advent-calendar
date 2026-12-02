export default {
  day: 20,
  topic: "Get to do",
  title: {
    en: "“I got to meet her”: lucky or forced?",
    uk: "«I got to meet her»: пощастило чи змусили?",
  },
  teaser: {
    en: "Is “get to” the same as “have to”? Not at all. One is a duty, the other is a treat.",
    uk: "Чи «get to» те саме, що «have to»? Зовсім ні. Одне — обов’язок, інше — приємність.",
  },
  minutes: 6,
  format: 'choose',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Get to + verb** means that you had the **chance** or the **privilege** to do something. Often it is something special, or something you were allowed to do.\n\nIt is very different from **have to** (duty). Think of it as “I was lucky enough to…”.",
        uk: "**Get to + дієслово** означає, що в тебе була **нагода** або **привілей** щось зробити. Часто це щось особливе або те, що тобі дозволили.\n\nЦе дуже відрізняється від **have to** (обов’язок). Його можна сприймати як «мені пощастило…».",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "I **got to meet** my favourite author last month!",
          uk: "Минулого місяця мені пощастило познайомитися з моїм улюбленим автором!",
        },
        {
          en: "She **gets to leave** work early on Fridays.",
          uk: "По п’ятницях їй можна йти з роботи раніше.",
          note: {
            en: "It sounds like a nice perk.",
            uk: "Звучить як приємна перевага.",
          },
        },
        {
          en: "We **got to see** the northern lights on our trip.",
          uk: "Під час подорожі нам пощастило побачити північне сяйво.",
        },
      ],
    },
    {
      type: 'choice',
      id: 'meaning',
      prompt: {
        en: "What does “get to” mean in each sentence?",
        uk: "Що означає «get to» у кожному реченні?",
      },
      items: [
        {
          context: {
            en: "“I got to meet her.”",
            uk: "«I got to meet her.»",
          },
          options: [
            {
              text: "I had the chance to meet her.",
              correct: true,
              feedback: {
                en: "Yes! It was an opportunity, probably a nice one.",
                uk: "Так! Це була нагода, імовірно приємна.",
              },
            },
            {
              text: "I was forced to meet her.",
              correct: false,
              feedback: {
                en: "That would be “I had to meet her”. “Get to” is about a chance, not a duty.",
                uk: "Це було б «I had to meet her». «Get to» — про нагоду, а не про обов’язок.",
              },
            },
            {
              text: "I received her.",
              correct: false,
              feedback: {
                en: "A natural guess, because “get” often means “receive”. But before “to + verb” it means “have the chance”.",
                uk: "Природне припущення, адже «get» часто означає «отримати». Але перед «to + дієслово» воно означає «мати нагоду».",
              },
            },
          ],
        },
        {
          context: {
            en: "“Do you get to travel for work?”",
            uk: "«Do you get to travel for work?»",
          },
          options: [
            {
              text: "Is travelling a part of your job (and do you have the chance)?",
              correct: true,
              feedback: {
                en: "Yes. You are asking whether the job gives them that opportunity.",
                uk: "Так. Ти питаєш, чи робота дає людині таку можливість.",
              },
            },
            {
              text: "Do you have to buy a ticket?",
              correct: false,
              feedback: {
                en: "Not quite. The question is about the chance to travel, not about tickets.",
                uk: "Не зовсім. Питання про можливість подорожувати, а не про квитки.",
              },
            },
          ],
        },
        {
          context: {
            en: "Everyone is going out tonight. “And I get to stay home and do my taxes.” (said with a sigh)",
            uk: "Усі сьогодні кудись ідуть. «And I get to stay home and do my taxes.» (кажуть зі зітханням)",
          },
          options: [
            {
              text: "The speaker feels lucky.",
              correct: false,
              feedback: {
                en: "Good thinking, but listen to the sigh. Here it is a joke.",
                uk: "Гарна думка, але прислухайся до зітхання. Це жарт.",
              },
            },
            {
              text: "It is a joke: the speaker doesn’t enjoy it at all.",
              correct: true,
              feedback: {
                en: "Yes! English speakers use “get to” ironically for boring jobs: “lucky me”.",
                uk: "Так! Англомовні вживають «get to» іронічно про нудні справи: «ну просто щастя!»",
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
        en: "**Get to** + verb = you can do something nice, and you are happy about it. “Tomorrow I get to stay in bed until ten!”",
        uk: "**Get to** + дієслово = випала нагода зробити щось приємне, і це тішить. «Tomorrow I get to stay in bed until ten!»",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Use **get to** for chances and rights, **have to** for duties. “Not everyone **gets to** do a job they love.” Also notice the tense: “I got to” is past (one time), “I get to” is a regular or present chance.",
        uk: "**Get to** — для нагод і прав, **have to** — для обов’язків. «Not everyone **gets to** do a job they love». Зверни увагу й на час: «I got to» — минуле (одного разу), «I get to» — регулярна або теперішня можливість.",
      },
    },
    {
      type: 'write',
      id: 'myyear',
      prompt: {
        en: "Your turn. What did you get to do this year? Write one or two sentences.",
        uk: "Твоя черга. Що тобі пощастило зробити цього року? Напиши одне-два речення.",
      },
      starters: ["This year I got to ", "This year I finally got to ", "I’d love to get to "],
      placeholder: {
        en: "This year I got to…",
        uk: "This year I got to…",
      },
    },
  ],
  takeaway: {
    en: "“I got to…” means “I had the chance to…” — a small way to say you feel lucky.",
    uk: "«I got to…» означає «Мені випала нагода…» — маленький спосіб сказати, що тобі пощастило.",
  },
};
