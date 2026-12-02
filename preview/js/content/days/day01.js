export default {
  day: 1,
  topic: "Small talk",
  title: {
    en: "Small talk: the art of saying a little, nicely",
    uk: "Small talk: мистецтво мовити небагато, але приємно",
  },
  teaser: {
    en: "Someone says, “Cold today, isn’t it?” Is that a weather report or an invitation?",
    uk: "Хтось каже: «Cold today, isn’t it?». Це прогноз погоди чи запрошення до розмови?",
  },
  minutes: 5,
  format: 'dialogue',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**Small talk** is light conversation about nothing serious: the weather, the weekend, coffee, the queue you are standing in. Its real job is not information. It says, “I’m friendly, and it’s nice to share this moment with you.”\n\nThe secret of good small talk is simple: don’t answer with one word. Give a little **and ask something back**.",
        uk: "**Small talk** — це легка розмова ні про що серйозне: погода, вихідні, кава, черга, у якій ви стоїте. Її справжнє завдання не передати інформацію. Вона каже: «Зі мною легко, і мені приємно розділити з тобою цю мить».\n\nСекрет гарної розмови простий: не відповідай одним словом. Додай трошки від себе **і постав зустрічне запитання**.",
      },
    },
    {
      type: 'dialogue',
      setting: {
        en: "Two people wait for a bus on a freezing December morning.",
        uk: "Двоє чекають на автобус холодного грудневого ранку.",
      },
      lines: [
        { who: "Anna", en: "Freezing today, isn’t it?", uk: "Ну й мороз сьогодні, правда?" },
        { who: "Tom", en: "I know! I can’t feel my fingers. Are you off to work?", uk: "Ще б пак! Я пальців не відчуваю. Ти на роботу?" },
        { who: "Anna", en: "Yes, last week before the holidays, thank goodness. You?", uk: "Так, останній тиждень перед святами, слава богу. А ти?" },
        { who: "Tom", en: "Same here. Any plans for the break?", uk: "Я теж. Маєш якісь плани на свята?" },
      ],
    },
    {
      type: 'choice',
      id: 'keep-going',
      prompt: {
        en: "Which reply keeps the conversation alive?",
        uk: "Яка відповідь підтримує розмову?",
      },
      items: [
        {
          context: {
            en: "A colleague at the coffee machine: “Busy week?”",
            uk: "Колега біля кавомашини: «Busy week?»",
          },
          options: [
            {
              text: "Yes.",
              correct: false,
              feedback: {
                en: "It’s true, but it closes the door. One word gives the other person nothing to pick up.",
                uk: "Це правда, але розмова на цьому закінчується. Одне слово не дає співрозмовнику за що зачепитися.",
              },
            },
            {
              text: "Pretty busy! Too many emails. How about you?",
              correct: true,
              feedback: {
                en: "Perfect: a little detail plus a question back. Now they can answer easily.",
                uk: "Чудово: трішки подробиць і питання у відповідь. Тепер співрозмовнику легко продовжити.",
              },
            },
            {
              text: "I have a lot of problems at work and I’m very tired.",
              correct: false,
              feedback: {
                en: "Honest, but a bit heavy for a coffee machine. Small talk likes light things.",
                uk: "Щиро, але трохи важкувато для кавомашини. Small talk любить легкі теми.",
              },
            },
          ],
        },
        {
          context: {
            en: "A neighbour in the lift: “Any plans for the weekend?”",
            uk: "Сусід у ліфті: «Any plans for the weekend?»",
          },
          options: [
            {
              text: "Not much, just cooking and a film. What about you?",
              correct: true,
              feedback: {
                en: "Nice! Even “not much” sounds friendly when you add one detail and a question.",
                uk: "Гарно! Навіть «not much» звучить приязно, коли додаєш деталь і запитання.",
              },
            },
            {
              text: "Why do you ask?",
              correct: false,
              feedback: {
                en: "This can sound suspicious, as if the question was strange. It was just friendly chat!",
                uk: "Це може прозвучати підозріло, ніби питання було дивне. А це ж просто приязна балачка!",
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
        en: "Small talk is like ping-pong: someone asks, you answer and send the ball back. The easiest way to send it back is **And you?** or **What about you?**",
        uk: "Small talk — як пінг-понг: тебе питають, ти відповідаєш і відбиваєш м’ячик назад. Найпростіше відбити його так: **And you?** або **What about you?**",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Listen to the short question at the end of “Lovely day, isn’t it?”. With a **falling** voice it is not a real question: the speaker expects you to agree, so agree and add something: “It is, yeah. Finally some sun!” With a **rising** voice, the speaker really wants to check something.",
        uk: "Прислухайся до короткого питання в кінці «Lovely day, isn’t it?». Якщо голос **знижується**, це не справжнє питання: від тебе чекають згоди, тож погодься й додай щось від себе: «It is, yeah. Finally some sun!» Якщо голос **підвищується**, людина справді хоче щось уточнити.",
      },
    },
    {
      type: 'note',
      kind: 'culture',
      title: { en: "Safe topics", uk: "Безпечні теми" },
      body: {
        en: "In many English-speaking places, safe small-talk topics are **the weather, food, travel, weekend plans, pets and the journey** (“Did you find us OK?”). People usually avoid money, salary, age, politics and religion with someone they have just met. A quick “How are you?” is a greeting, not a real question: answer briefly and ask it back.",
        uk: "У багатьох англомовних країнах безпечні теми для small talk — **погода, їжа, подорожі, плани на вихідні, домашні улюбленці та дорога** («Did you find us OK?»). При першому знайомстві зазвичай не обговорюють гроші, зарплату, вік, політику й релігію. Швидке «How are you?» — це вітання, а не справжнє питання: відповідай коротко й питай у відповідь.",
      },
    },
    {
      type: 'note',
      kind: 'tip',
      body: {
        en: "A handy formula: **answer + detail + question**. “Good, thanks! Just got back from my parents’. How about you?”",
        uk: "Зручна формула: **відповідь + деталь + запитання**. «Good, thanks! Just got back from my parents’. How about you?»",
      },
    },
  ],
  takeaway: {
    en: "Don’t just answer: add a little detail and ask something back.",
    uk: "Не просто відповідай: додай маленьку деталь і спитай щось у відповідь.",
  },
};
