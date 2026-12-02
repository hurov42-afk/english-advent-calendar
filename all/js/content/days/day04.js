export default {
  day: 4,
  topic: "Fair enough",
  title: {
    en: "“Fair enough”: how to give a point without giving in",
    uk: "«Fair enough»: як визнати чиюсь рацію й не здатися",
  },
  teaser: {
    en: "Your friend explains why they hate group trips. You don’t agree, but they have a point.",
    uk: "Друг пояснює, чому ненавидить групові поїздки. Ти з ним не погоджуєшся, але в його словах є сенс.",
  },
  minutes: 4,
  format: 'dialogue',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Fair enough** means “OK, that’s a reasonable point.” You are not saying “I agree with you completely”. You are saying, “I see why you think so, and I accept it.”\n\nIt is a calm, polite way to end a small disagreement without a fight. It is very common in British English, and Americans understand it too.",
        uk: "**Fair enough** означає «Гаразд, це слушна думка». Ти не кажеш «Я повністю з тобою погоджуюся». Ти кажеш: «Бачу, чому ти так думаєш, і приймаю це».\n\nЦе спокійний, ввічливий спосіб закрити невелику суперечку без сварки. Фраза дуже поширена в британській англійській, а американці її теж розуміють.",
      },
    },
    {
      type: 'dialogue',
      setting: {
        en: "Two friends plan a New Year’s Eve party.",
        uk: "Двоє друзів планують новорічну вечірку.",
      },
      lines: [
        { who: "Mia", en: "Let’s not invite the whole office. I’d rather have a small party.", uk: "Давай не кликати весь офіс. Мені більше до душі невеличка вечірка." },
        { who: "Ben", en: "Really? I thought the more, the merrier.", uk: "Справді? А я думав, що чим більше, тим веселіше." },
        { who: "Mia", en: "Last year I couldn’t talk to anyone properly. It was too loud.", uk: "Торік я ні з ким нормально не поговорила. Було надто гамірно." },
        { who: "Ben", en: "Fair enough. Let’s keep it to ten people.", uk: "Слушно. Тоді обмежмося десятьма людьми." },
      ],
    },
    {
      type: 'choice',
      id: 'which-reply',
      prompt: {
        en: "Which reply fits best?",
        uk: "Яка відповідь підходить найкраще?",
      },
      items: [
        {
          context: {
            en: "“I don’t like phoning people. I’d rather send a message.”",
            uk: "«Я не люблю телефонувати. Краще напишу повідомлення».",
          },
          options: [
            {
              text: "Fair enough. Whatever works for you.",
              correct: true,
              feedback: {
                en: "Yes: you accept their reason, and you stay friendly.",
                uk: "Так: ти приймаєш пояснення, і розмова лишається приязною.",
              },
            },
            {
              text: "That’s the fairest thing I’ve ever heard.",
              correct: false,
              feedback: {
                en: "Good try with “fair”, but that sounds like a big compliment. “Fair enough” is much lighter.",
                uk: "Непогана спроба з «fair», але це звучить як великий комплімент. «Fair enough» набагато легше.",
              },
            },
            {
              text: "Fair enough! I’m so happy you said that!",
              correct: false,
              feedback: {
                en: "It’s grammatical, but too excited. “Fair enough” is calm and a little dry.",
                uk: "Граматично правильно, але надто емоційно. «Fair enough» — спокійне й трохи стримане.",
              },
            },
          ],
        },
        {
          context: {
            en: "Your friend: “I’m not paying £10 for a cocktail. That’s crazy.”",
            uk: "Друг: «Я не платитиму десять фунтів за коктейль. Це божевілля».",
          },
          options: [
            {
              text: "Fair enough. Let’s find a cheaper bar.",
              correct: true,
              feedback: {
                en: "Exactly. You accept the point and move on to a solution.",
                uk: "Саме так. Ти визнаєш аргумент і переходиш до рішення.",
              },
            },
            {
              text: "Fair enough. You are wrong.",
              correct: false,
              feedback: {
                en: "These two parts don’t fit together. “Fair enough” says the point is reasonable, so “you are wrong” would confuse people.",
                uk: "Ці дві частини не поєднуються. «Fair enough» каже, що аргумент слушний, тож «you are wrong» збило б співрозмовника з пантелику.",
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
        en: "When someone gives you a good reason, you can say **Fair enough** = “OK, I understand.” “I can’t stay late, my train is at six.” — “Fair enough!”",
        uk: "Коли хтось наводить слушну причину, можна сказати **Fair enough** = «Гаразд, розумію». «I can’t stay late, my train is at six.» — «Fair enough!»",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Careful with the tone. Said **warmly**, “fair enough” is generous. Said **flatly**, it can mean “OK, I won’t argue, but I’m not convinced”. Similar phrases: **That’s fair**, **Fair point**, **I see where you’re coming from**. Don’t mix it up with **Fair play** (British and Irish: “well done, good for you”), which means something different.",
        uk: "Стеж за тоном. Сказане **тепло**, «fair enough» звучить щедро. Сказане **байдуже**, воно може означати «Гаразд, не сперечатимусь, але мене це не переконало». Схожі фрази: **That’s fair**, **Fair point**, **I see where you’re coming from**. Не плутай із **Fair play** (у Британії та Ірландії: «молодець, так тримати») — це вже інше значення.",
      },
    },
  ],
  takeaway: {
    en: "“Fair enough” = “OK, that’s reasonable”: you accept the point, not necessarily the whole opinion.",
    uk: "«Fair enough» = «Гаразд, це слушно»: ти приймаєш аргумент, а не обов’язково всю думку.",
  },
};
