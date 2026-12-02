export default {
  day: 22,
  topic: "Do you mind?",
  title: {
    en: "“Do you mind?” — when “no” means “go ahead”",
    uk: "«Do you mind?» — коли «ні» означає «будь ласка»",
  },
  teaser: {
    en: "Someone asks if they can sit next to you. You want to say yes. So which word do you start with?",
    uk: "Хтось питає, чи можна сісти поруч. Ти хочеш погодитися. З якого слова почати?",
  },
  minutes: 6,
  format: 'choose',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Mind** means “to be bothered” or “to have a problem with something”. So **“Do you mind if I sit here?”** really asks: **“Is it a problem for you?”**\n\nIf it is _not_ a problem, you answer **No**. If it is a problem, you answer **Yes**. That is why a friendly “Yes!” can sound like a refusal, and a polite “No” can mean “please, go ahead”.",
        uk: "**Mind** означає «заперечувати» або «мати з чимось проблему». Тож **«Do you mind if I sit here?»** насправді питає: **«Тебе це не турбує?»**\n\nЯкщо проблеми _немає_, відповідаєш **No**. Якщо є — **Yes**. Тому привітне «Yes!» може прозвучати як відмова, а ввічливе «No» означає «будь ласка».",
      },
    },
    {
      type: 'choice',
      id: 'situations',
      prompt: {
        en: "What do you answer?",
        uk: "Що ти відповіси?",
      },
      items: [
        {
          context: {
            en: "In a café, a stranger points at the empty chair next to you: “Do you mind if I sit here?” You are happy to share.",
            uk: "У кав’ярні незнайомець показує на вільний стілець поруч: «Do you mind if I sit here?» Ти не проти.",
          },
          options: [
            {
              text: "No, not at all. Go ahead.",
              correct: true,
              feedback: {
                en: "Perfect. “Not at all” means “it is not a problem at all”, and “Go ahead” makes it very clear.",
                uk: "Чудово. «Not at all» означає «зовсім не проблема», а «Go ahead» робить усе очевидним.",
              },
            },
            {
              text: "Yes, please!",
              correct: false,
              feedback: {
                en: "A very common slip, and a kind one! But “Yes” answers “do you mind?”, so it sounds like “Yes, I mind.” Try “Please do” or “Go ahead”.",
                uk: "Дуже поширена помилка, до того ж щира! Але «Yes» відповідає на «чи ти проти?», тож звучить як «Так, я проти». Спробуй «Please do» або «Go ahead».",
              },
            },
          ],
        },
        {
          context: {
            en: "Your colleague: “Would you mind closing the window?” You are happy to do it.",
            uk: "Колега: «Would you mind closing the window?» Ти охоче це зробиш.",
          },
          options: [
            {
              text: "Of course not. I’ll do it now.",
              correct: true,
              feedback: {
                en: "Yes. “Of course not” = “I don’t mind”. It is warm and clear.",
                uk: "Так. «Of course not» = «я не проти». Тепло й ясно.",
              },
            },
            {
              text: "No problem, happy to.",
              correct: true,
              feedback: {
                en: "Also great! “No problem” is a very natural way to agree to a request.",
                uk: "Теж чудово! «No problem» — дуже природний спосіб погодитися на прохання.",
              },
            },
            {
              text: "Yes, of course.",
              correct: false,
              feedback: {
                en: "People will understand you, but literally it says “Yes, I would mind.” Safer: “Of course not.”",
                uk: "Тебе зрозуміють, але дослівно це «Так, мені це заважає». Надійніше: «Of course not».",
              },
            },
          ],
        },
        {
          context: {
            en: "A friend: “Do you mind if I use your phone charger?” You need it right now.",
            uk: "Друг: «Do you mind if I use your phone charger?» Тобі він потрібен просто зараз.",
          },
          options: [
            {
              text: "No, go ahead.",
              correct: false,
              feedback: {
                en: "This means “yes, you can use it” — not what you want. It is a lovely answer on another day!",
                uk: "Це означає «так, користуйся» — не те, що ти хочеш. Чудова відповідь, але в інший день!",
              },
            },
            {
              text: "Actually, I’d rather you didn’t. I need it right now.",
              correct: true,
              feedback: {
                en: "Yes. “Actually, I’d rather you didn’t” is soft and clear, and you give a short reason.",
                uk: "Так. «Actually, I’d rather you didn’t» звучить м’яко й чітко, а ще ти даєш коротке пояснення.",
              },
            },
            {
              text: "Yes, I do.",
              correct: false,
              feedback: {
                en: "Clear, but a bit sharp for a friend. Soften it, and add a reason.",
                uk: "Чітко, але трохи різко для друга. Пом’якши й додай причину.",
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
        en: "Short rule: in answer to **Do you mind…?**, **no** means **OK**. Say “No, it’s fine!” and smile.",
        uk: "Коротке правило: у відповідь на **Do you mind…?** слово **no** означає **гаразд**. Скажи «No, it’s fine!» і всміхнися.",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "**Would you mind if I** + past form is extra polite: “Would you mind if I turned the heating up?” The past form here adds politeness; it is not about the past. And said sharply on its own, **Do you mind?!** is a complaint: “Do you mind? That’s my seat.”",
        uk: "**Would you mind if I** + форма минулого часу звучить особливо ввічливо: «Would you mind if I turned the heating up?» Минула форма тут додає ввічливості й не стосується минулого. А різке **Do you mind?!** саме по собі — це вже докір: «Do you mind? That’s my seat».",
      },
    },
    {
      type: 'note',
      kind: 'tip',
      title: {
        en: "Safe answers",
        uk: "Безпечні відповіді",
      },
      body: {
        en: "**Yes, you may:** Not at all. / Go ahead. / Please do. / Of course not.\n**No, sorry:** Actually, I’d rather you didn’t. / I’m sorry, but I’d prefer you didn’t.\n\nIn casual speech many people simply say **Sure** or **No problem**, and everyone understands. A bare “Yes” is the risky one.",
        uk: "**Так, можна:** Not at all. / Go ahead. / Please do. / Of course not.\n**Ні, на жаль:** Actually, I’d rather you didn’t. / I’m sorry, but I’d prefer you didn’t.\n\nУ невимушеній розмові багато хто відповідає просто **Sure** чи **No problem**, і всі розуміють. Ризиковане саме голе «Yes».",
      },
    },
    {
      type: 'note',
      kind: 'culture',
      body: {
        en: "English speakers often avoid a hard “No”. A short softener (“Actually…”, “I’d rather…”, “Sorry, but…”) makes a refusal sound polite, not rude.",
        uk: "Англомовні часто уникають різкого «No». Коротке пом’якшення («Actually…», «I’d rather…», «Sorry, but…») робить відмову ввічливою, а не грубою.",
      },
    },
  ],
  takeaway: {
    en: "To say yes to “Do you mind?”, say “Not at all” or “Go ahead”.",
    uk: "Щоб погодитися на «Do you mind?», кажи «Not at all» або «Go ahead».",
  },
};
