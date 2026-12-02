export default {
  day: 19,
  topic: "Hope vs wish",
  title: {
    en: "Hope or wish? “Maybe” versus “if only”",
    uk: "Hope чи wish? «Можливо» проти «якби ж то»",
  },
  teaser: {
    en: "Both can be translated as “сподіватися” or “бажати”. But English hears a big difference.",
    uk: "Обидва можна перекласти як «сподіватися» або «бажати». Але англійська чує велику різницю.",
  },
  minutes: 6,
  format: 'compare',
  blocks: [
    {
      type: 'text',
      body: {
        en: "Use **hope** when the thing is _possible_: it may happen, it may be true. Use **wish** when it is _not real_ now, or when you regret the past.\n\nSo **hope** looks to a real future, and **wish** looks at a dream or a regret.",
        uk: "Вживай **hope**, коли це _можливо_: воно може статися або виявитися правдою. Вживай **wish**, коли це _нереально_ зараз або коли шкодуєш про минуле.\n\nТож **hope** дивиться в реальне майбутнє, а **wish** — на мрію чи жаль.",
      },
    },
    {
      type: 'compare',
      items: [
        {
          term: "I hope + present / will",
          gist: {
            en: "A real possibility. It may well happen.",
            uk: "Реальна можливість. Цілком може статися.",
          },
          example: {
            en: "I hope it doesn’t rain tomorrow.",
            uk: "Сподіваюся, завтра не буде дощу.",
          },
        },
        {
          term: "I wish + past",
          gist: {
            en: "Unreal now. You would like things to be different.",
            uk: "Нереально зараз. Хочеться, щоб усе було інакше.",
          },
          example: {
            en: "I wish I had more free time.",
            uk: "Шкода, що в мене немає більше вільного часу.",
          },
        },
        {
          term: "I wish + had + past participle",
          gist: {
            en: "A regret about the past. It is too late to change it.",
            uk: "Жаль про минуле. Змінити це вже запізно.",
          },
          example: {
            en: "I wish I had called her yesterday.",
            uk: "Шкода, що я не зателефонував їй учора.",
          },
        },
      ],
    },
    {
      type: 'gap',
      id: 'hopewish',
      prompt: {
        en: "Hope or wish?",
        uk: "Hope чи wish?",
      },
      items: [
        {
          text: "I ___ you have a lovely holiday!",
          uk: "Сподіваюся, у тебе будуть чудові свята!",
          options: ["hope", "wish"],
          answer: "hope",
          feedback: {
            en: "Yes. A holiday is a real future, and you want it to go well. “Hope” + a normal sentence.",
            uk: "Так. Свята — це реальне майбутнє, і ти хочеш, щоб вони минули добре. «Hope» + звичайне речення.",
          },
        },
        {
          text: "I ___ I could speak three languages.",
          uk: "Шкода, що я не володію трьома мовами.",
          options: ["hope", "wish"],
          answer: "wish",
          feedback: {
            en: "Right. It is not true now, so we use “wish” with “could” (a past-type form).",
            uk: "Правильно. Зараз це не так, тому вживаємо «wish» з «could» (форма, що виглядає як минулий час).",
          },
        },
        {
          text: "I ___ I had taken a warmer coat.",
          uk: "Шкода, що я не взяв тепліше пальто.",
          options: ["hope", "wish"],
          answer: "wish",
          feedback: {
            en: "Exactly: a regret about the past. “Wish” + “had taken”.",
            uk: "Саме так: жаль про минуле. «Wish» + «had taken».",
          },
        },
        {
          text: "We ___ you a Merry Christmas!",
          uk: "Ми бажаємо вам веселого Різдва!",
          options: ["hope", "wish"],
          answer: "wish",
          feedback: {
            en: "Yes. “Wish + person + good thing” is the fixed pattern for greetings.",
            uk: "Так. «Wish + людина + щось добре» — усталена схема для привітань.",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'culture',
      title: {
        en: "Two ways to greet at the holidays",
        uk: "Два способи привітати зі святами",
      },
      body: {
        en: "In the famous carol, **“We wish you a Merry Christmas”**, “wish” is a greeting: wish + person + noun phrase. It is not about something unreal. You can also say **“I hope you have a great holiday”**, where “hope” means “I truly think it can happen, and I want it”. Both are warm and correct.",
        uk: "У відомій колядці **«We wish you a Merry Christmas»** слово «wish» — це привітання: wish + людина + іменникова група. Воно не про нереальне. Можна сказати й **«I hope you have a great holiday»**, де «hope» означає «я вірю, що так і буде, і цього хочу». Обидва варіанти теплі й правильні.",
      },
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "Ask yourself: can it really happen? Then use **hope**. Is it only a dream, or is it too late? Then use **wish**. “I hope you win!” but “I wish I could fly.”",
        uk: "Спитай себе: це справді може статися? Тоді **hope**. Це лише мрія або вже запізно? Тоді **wish**. «I hope you win!», але «I wish I could fly».",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "After “wish” about the present, you may hear **I wish I were** (formal) or **I wish I was** (very common in speech): “I wish I were taller.”",
        uk: "Після «wish» про теперішнє можна почути **I wish I were** (офіційніше) або **I wish I was** (дуже поширене в мовленні): «I wish I were taller».",
      },
    },
  ],
  takeaway: {
    en: "Hope for what can happen. Wish for what cannot, or what you cannot change.",
    uk: "Hope — для того, що може статися. Wish — для того, що неможливе або чого вже не змінити.",
  },
};
