export default {
  day: 21,
  topic: "Tell me about it!",
  title: {
    en: "“Tell me about it!” — please, don’t",
    uk: "«Tell me about it!» — будь ласка, не розповідай",
  },
  teaser: {
    en: "Your friend says it after your complaint. Do they want your whole story?",
    uk: "Друг каже це після твоєї скарги. Невже йому потрібна вся історія?",
  },
  minutes: 5,
  format: 'choose',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Tell me about it** usually does _not_ ask for a story. It means **“I know exactly what you mean — the same happens to me!”** It is a friendly way to agree, often about something annoying.\n\nThis is a classic trap: the words say one thing and the meaning is almost the opposite.",
        uk: "**Tell me about it** зазвичай _не_ просить розповіді. Це означає **«Я чудово тебе розумію — зі мною те саме!»** Це дружній спосіб погодитися, часто про щось прикре.\n\nЦе класична пастка: слова кажуть одне, а значення майже протилежне.",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "— This traffic is terrible.\n— **Tell me about it.** I’ve been in the car for an hour.",
          uk: "— Ці затори просто жах.\n— І не кажи. Я вже годину сиджу в машині.",
        },
        {
          en: "— Winter mornings are so hard.\n— **Tell me about it!**",
          uk: "— Зимові ранки такі важкі.\n— Ой, і не кажи!",
        },
      ],
    },
    {
      type: 'choice',
      id: 'trap',
      prompt: {
        en: "What does the second speaker mean?",
        uk: "Що має на увазі другий мовець?",
      },
      items: [
        {
          context: {
            en: "A: “Work was awful today. The whole system crashed.”\nB: “Tell me about it. Mine crashed twice.”",
            uk: "A: «Робота сьогодні була жахлива. Вся система зависла».\nB: «І не кажи. У мене двічі».",
          },
          options: [
            {
              text: "“I know exactly what you mean.”",
              correct: true,
              feedback: {
                en: "Yes! B agrees and adds their own story. B does not need A to explain.",
                uk: "Так! B погоджується й додає власну історію. Пояснювати A не потрібно.",
              },
            },
            {
              text: "“Please explain what happened.”",
              correct: false,
              feedback: {
                en: "It is the literal reading, and the trap! B is already sharing the same problem.",
                uk: "Це буквальне прочитання, і це пастка! B вже ділиться такою самою проблемою.",
              },
            },
          ],
        },
        {
          context: {
            en: "A: “I met someone amazing at the party!”\nB: “Ooh! Tell me all about it!” (big smile)",
            uk: "A: «Я зустріла на вечірці когось чудового!»\nB: «О! Розкажи мені все!» (широко усміхається)",
          },
          options: [
            {
              text: "“I feel the same.”",
              correct: false,
              feedback: {
                en: "Here the speaker is really curious. Notice “all”, and the excited face.",
                uk: "Тут мовець справді цікавиться. Зверни увагу на «all» і радісний вигляд.",
              },
            },
            {
              text: "“I want to hear the whole story.”",
              correct: true,
              feedback: {
                en: "Right. “Tell me all about it!” is a real invitation to talk.",
                uk: "Правильно. «Tell me all about it!» — справжнє запрошення до розмови.",
              },
            },
          ],
        },
        {
          context: {
            en: "Which version sounds like agreement?",
            uk: "Який варіант звучить як згода?",
          },
          options: [
            {
              text: "“Tell me about it.” (tired voice, a sigh)",
              correct: true,
              feedback: {
                en: "Yes. A flat, tired voice shows “I have the same problem”.",
                uk: "Так. Рівний, втомлений голос означає «в мене така сама проблема».",
              },
            },
            {
              text: "“Oh, tell me all about it!” (bright, excited)",
              correct: false,
              feedback: {
                en: "This one invites a story. The energy and the word “all” give it away.",
                uk: "Цей варіант запрошує до розповіді. Це видають енергія та слово «all».",
              },
            },
          ],
        },
      ],
    },
    {
      type: 'note',
      kind: 'tip',
      title: {
        en: "How to hear the difference",
        uk: "Як почути різницю",
      },
      body: {
        en: "**Agreement:** short, flat or falling voice, often a sigh. The phrase is just “Tell me about it.”\n**Real request:** brighter and warmer, often longer: “Tell me **all** about it!” or “Tell me about your trip.”",
        uk: "**Згода:** коротко, рівний або спадний голос, часто зітхання. Фраза саме «Tell me about it».\n**Справжнє прохання:** яскравіше й тепліше, часто довше: «Tell me **all** about it!» або «Tell me about your trip».",
      },
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Someone complains, and you have the same problem? Say **Tell me about it!** = “Me too, I know!” “I’m so tired today.” — “Tell me about it!”",
        uk: "Хтось скаржиться, а в тебе та сама біда? Скажи **Tell me about it!** = «І не кажи!». «I’m so tired today.» — «Tell me about it!»",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "It is informal, and mostly used about _unpleasant_ things (traffic, weather, Mondays). For good news, people more often say “Me too!” or “I know, right?”",
        uk: "Це неформальна фраза, і найчастіше її вживають про _неприємне_ (затори, погоду, понеділки). Про добрі новини частіше кажуть «Me too!» або «I know, right?»",
      },
    },
  ],
  takeaway: {
    en: "“Tell me about it” usually means “I totally agree” — listen to the voice, not only the words.",
    uk: "«Tell me about it» зазвичай означає «повністю з тобою погоджуюся» — слухай голос, а не лише слова.",
  },
};
