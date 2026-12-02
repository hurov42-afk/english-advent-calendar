export default {
  day: 2,
  topic: "I'm good",
  title: {
    en: "“I’m good” — the politest way to say no",
    uk: "«I’m good» — найввічливіший спосіб сказати «ні»",
  },
  teaser: {
    en: "Someone offers you more cake. You answer “I’m good”. Did you just say yes or no?",
    uk: "Тобі пропонують ще торта. Ти відповідаєш «I’m good». То це було «так» чи «ні»?",
  },
  minutes: 5,
  format: 'choose',
  blocks: [
    {
      type: 'text',
      body: {
        en: "You know **I’m good** as an answer to “How are you?”. But after an _offer_, the same two words mean **“No, thank you — I have everything I need.”**\n\nIt sounds relaxed and friendly, and that is why people love it: you say no without the word “no”.",
        uk: "Ти знаєш **I’m good** як відповідь на «How are you?». Але після _пропозиції_ ті самі два слова означають **«Ні, дякую — мені всього вистачає»**.\n\nЦе звучить невимушено й приязно, і саме за це фразу люблять: відмовляєш, не кажучи слова «ні».",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "— More coffee?\n— **I’m good**, thanks.",
          uk: "— Ще кави?\n— Ні, дякую, мені досить.",
        },
        {
          en: "— Do you need a bag?\n— No, **I’m good**.",
          uk: "— Вам потрібен пакет?\n— Ні, не треба.",
        },
        {
          en: "— Want me to carry that for you?\n— **I’m good**, but thank you!",
          uk: "— Допомогти тобі це донести?\n— Я впораюся, але дякую!",
          note: {
            en: "Adding “thanks” or “but thank you” keeps it warm.",
            uk: "«Thanks» або «but thank you» додають теплоти.",
          },
        },
      ],
    },
    {
      type: 'choice',
      id: 'meaning',
      prompt: {
        en: "What does “I’m good” mean here? Choose the best reading.",
        uk: "Що тут означає «I’m good»? Обери найкраще тлумачення.",
      },
      items: [
        {
          context: {
            en: "Waiter: “Can I get you anything else?”\nGuest: “I’m good, thanks.”",
            uk: "Офіціант: «Принести вам ще щось?»\nГість: «I’m good, thanks».",
          },
          options: [
            {
              text: "No, thank you. Nothing else.",
              correct: true,
              feedback: {
                en: "Exactly. After an offer, “I’m good” is a soft “no, thanks”.",
                uk: "Саме так. Після пропозиції «I’m good» — це м’яке «ні, дякую».",
              },
            },
            {
              text: "Yes, please. Something good.",
              correct: false,
              feedback: {
                en: "Easy to think so! But “good” describes the guest, not the food: “I’m fine as I am.”",
                uk: "Легко так подумати! Але «good» тут про самого гостя, а не про їжу: «мені й так добре».",
              },
            },
            {
              text: "I am a good person.",
              correct: false,
              feedback: {
                en: "Nice idea, but nobody is talking about character here. It simply means “I don’t need anything.”",
                uk: "Гарна версія, але про характер тут не йдеться. Це просто «мені нічого не треба».",
              },
            },
          ],
        },
        {
          context: {
            en: "Friend: “Hey! How’s it going?”\nYou: “I’m good! You?”",
            uk: "Друг: «Привіт! Як справи?»\nТи: «I’m good! You?»",
          },
          options: [
            {
              text: "No, thanks.",
              correct: false,
              feedback: {
                en: "Not this time: there was no offer, only a greeting. Context decides!",
                uk: "Не цього разу: пропозиції не було, лише привітання. Усе вирішує контекст!",
              },
            },
            {
              text: "I’m fine. Everything is OK.",
              correct: true,
              feedback: {
                en: "Yes! After “How are you?” it keeps its usual meaning.",
                uk: "Так! Після «How are you?» фраза зберігає звичне значення.",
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
        en: "Simple rule: a _question about you_ → “I’m good” = I’m fine. An _offer_ → “I’m good” = no, thanks.",
        uk: "Просте правило: _питання про тебе_ → «I’m good» = у мене все добре. _Пропозиція_ → «I’m good» = ні, дякую.",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Close relatives: **I’m fine, thanks** (a bit more neutral), **I’m all set** (very American: “I have everything”), and **I’m OK for now** (maybe later). In a formal situation, **No, thank you** is still the safest choice.",
        uk: "Близькі родичі: **I’m fine, thanks** (трохи нейтральніше), **I’m all set** (дуже по-американськи: «у мене все є») та **I’m OK for now** (можливо, пізніше). В офіційній ситуації найбезпечніше й далі казати **No, thank you**.",
      },
    },
  ],
  takeaway: {
    en: "After an offer, “I’m good” means “no, thanks” — friendly, short and very natural.",
    uk: "Після пропозиції «I’m good» означає «ні, дякую» — приязно, коротко й дуже природно.",
  },
};
