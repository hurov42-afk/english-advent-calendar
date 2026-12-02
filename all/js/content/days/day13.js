export default {
  day: 13,
  topic: "My bad",
  title: {
    en: "“My bad” — two tiny words for a small mistake",
    uk: "«My bad» — два крихітні слова про невелику помилку",
  },
  teaser: {
    en: "You took someone else’s cup by accident. What do you say? It depends on who is watching.",
    uk: "Чужа чашка випадково опинилася у твоїх руках. Що сказати? Залежить від того, хто поруч.",
  },
  minutes: 5,
  format: 'choose',
  blocks: [
    {
      type: 'text',
      body: {
        en: "**My bad** is an informal way to say **“That was my mistake.”** It is short, light and a little playful: you take the blame, and you do not make a drama out of it.\n\nIt works for _small_ things: the wrong time, the wrong link, forgetting the milk. It started as American slang, but you can hear it all over the English-speaking world now.",
        uk: "**My bad** — це неформальний спосіб сказати **«Це моя помилка»**. Коротко, легко й трохи жартівливо: ти береш провину на себе, але не робиш із цього драми.\n\nПідходить для _дрібниць_: переплутаний час, не те посилання, забуте молоко. Вислів прийшов з американського сленгу, але тепер його чути по всьому англомовному світу.",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "— You said seven, not eight!\n— Oh, **my bad**. I’ll fix it now.",
          uk: "— Ти казав о сьомій, а не о восьмій!\n— Ой, моя вина. Зараз виправлю.",
        },
        {
          en: "**My bad** — I sent you the wrong link.",
          uk: "Мій недогляд: я надіслав тобі не те посилання.",
        },
        {
          en: "Oops, **my bad**! I took your cup instead of mine.",
          uk: "Ой, це я! Узяв твою чашку замість своєї.",
          note: {
            en: "A smile helps. The tone says “no big deal”.",
            uk: "З усмішкою звучить найкраще. Тон каже: «нічого страшного».",
          },
        },
      ],
    },
    {
      type: 'choice',
      id: 'register',
      prompt: {
        en: "Is “My bad” the right choice here?",
        uk: "Чи доречне тут «My bad»?",
      },
      items: [
        {
          context: {
            en: "You spilled a little cocoa on your friend’s table.",
            uk: "У тебе вилилося трохи какао на стіл друга.",
          },
          options: [
            {
              text: "Oops, my bad! I’ll get a cloth.",
              correct: true,
              feedback: {
                en: "Perfect. A small accident between friends needs a small, light apology.",
                uk: "Чудово. Дрібна прикрість між друзями — і вибачення таке ж коротке й легке.",
              },
            },
            {
              text: "I sincerely apologise for the inconvenience.",
              correct: false,
              feedback: {
                en: "Grammatically fine, but it sounds like a hotel letter! For a spill at a friend’s home it is far too formal.",
                uk: "Граматично все гаразд, але це звучить як лист від готелю! Для розлитого какао в гостях — надто офіційно.",
              },
            },
          ],
        },
        {
          context: {
            en: "You deleted the wrong invoice and now you are writing to a client.",
            uk: "Видалено не той рахунок, і тепер ти пишеш клієнтові.",
          },
          options: [
            {
              text: "My bad!",
              correct: false,
              feedback: {
                en: "A good phrase in the wrong room. With a client, and in writing, it can sound careless.",
                uk: "Гарна фраза, але не в тій кімнаті. З клієнтом, та ще й письмово, вона може здатися недбалою.",
              },
            },
            {
              text: "I’m sorry for the mistake. I’ll correct it today.",
              correct: true,
              feedback: {
                en: "Yes. It is polite, clear, and it promises a fix. That is what a client wants to read.",
                uk: "Так. Ввічливо, зрозуміло й з обіцянкою виправити. Саме це клієнт хоче прочитати.",
              },
            },
          ],
        },
        {
          context: {
            en: "You forgot your best friend’s birthday dinner. She waited for an hour.",
            uk: "Святкова вечеря найкращої подруги вилетіла тобі з голови. Вона чекала годину.",
          },
          options: [
            {
              text: "Oh, my bad.",
              correct: false,
              feedback: {
                en: "It is too light for this. She was hurt, and she needs to hear that you understand it.",
                uk: "Для такого випадку це надто легко. Їй було прикро, і їй треба почути, що ти це розумієш.",
              },
            },
            {
              text: "I’m so sorry. I feel terrible. Can I make it up to you?",
              correct: true,
              feedback: {
                en: "Yes. A bigger mistake needs a warmer, fuller apology, and an offer to fix things.",
                uk: "Так. Більша помилка потребує теплішого й повнішого вибачення та пропозиції все виправити.",
              },
            },
          ],
        },
      ],
    },
    {
      type: 'compare',
      items: [
        {
          term: "My bad",
          gist: {
            en: "Very informal. Small mistakes, friends, quick chat.",
            uk: "Дуже неформально. Дрібниці, друзі, швидка розмова.",
          },
          example: {
            en: "My bad, I thought it was today!",
            uk: "Мій косяк, я думав, що це сьогодні!",
          },
        },
        {
          term: "Sorry, my mistake",
          gist: {
            en: "Neutral and safe. Fine with colleagues, shop staff, most people.",
            uk: "Нейтрально й безпечно. Підходить колегам, працівникам магазину, майже будь-кому.",
          },
          example: {
            en: "Sorry, my mistake. I’ll send the right file.",
            uk: "Вибачте, це моя помилка. Надішлю правильний файл.",
          },
        },
        {
          term: "I apologise",
          gist: {
            en: "Formal. Emails, official situations. (American spelling: apologize.)",
            uk: "Офіційно. Листи, офіційні ситуації. (В американському написанні: apologize.)",
          },
          example: {
            en: "I apologise for the delay in replying.",
            uk: "Перепрошую за те, що відповідаю із запізненням.",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "**My bad** = “Sorry, my mistake,” but very short and casual. Use it with friends, for small things. Not sure? Just say **Sorry!**",
        uk: "**My bad** = «Вибач, моя помилка», тільки дуже коротко й невимушено. Кажи так друзям і через дрібниці. Сумніваєшся? Просто скажи **Sorry!**",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "Two close relatives: **That’s on me** (especially American) takes responsibility a little more seriously: “The mix-up with the dates is on me.” **It’s my fault** works for big things too. A trap: after a real problem, “my bad” can sound as if you don’t care, so people may hear it as a non-apology.",
        uk: "Два близькі родичі: **That’s on me** (особливо в американській англійській) — так беруть відповідальність трохи серйозніше: «The mix-up with the dates is on me». **It’s my fault** годиться й для великих помилок. Пастка: після справжньої проблеми «my bad» може прозвучати так, ніби тобі байдуже, і його сприймуть як вибачення для годиться.",
      },
    },
    {
      type: 'note',
      kind: 'tip',
      body: {
        en: "“My bad” is a complete sentence on its own. Do not say “It is my bad” — people just say **My bad.** And if you are not sure how serious the situation is, choose **Sorry, my mistake.**",
        uk: "«My bad» — це готове речення. Не кажи «It is my bad» — кажуть просто **My bad.** А якщо сумніваєшся, наскільки ситуація серйозна, обирай **Sorry, my mistake.**",
      },
    },
  ],
  takeaway: {
    en: "“My bad” for small things with friends; “Sorry, my mistake” when in doubt; “I apologise” when it is formal.",
    uk: "«My bad» — для дрібниць між друзями; «Sorry, my mistake» — коли сумніваєшся; «I apologise» — коли офіційно.",
  },
};
