export default {
  day: 24,
  topic: "Here’s to…",
  title: {
    en: "“Here’s to…” — raise your glass",
    uk: "«Here’s to…» — підніми келих",
  },
  teaser: {
    en: "The last day of the calendar needs a proper ending. What do people say before they clink glasses?",
    uk: "Останній день календаря потребує гідного завершення. Що кажуть перед тим, як цокнутися?",
  },
  minutes: 5,
  format: 'write',
  blocks: [
    {
      type: 'text',
      body: {
        en: "A **toast** is a short good wish said with a raised glass, just before everyone drinks. The most useful pattern is **Here’s to + a person or a thing**: “Here’s to **you**!”, “Here’s to **new beginnings**!”\n\nThen everybody clinks glasses and says **Cheers!**",
        uk: "**Toast** (тост) — це коротке добре побажання, яке кажуть з піднятим келихом, перш ніж усі вип’ють. Найкорисніша модель — **Here’s to + людина або щось**: «Here’s to **you**!», «Here’s to **new beginnings**!»\n\nПотім усі цокаються й кажуть **Cheers!**",
      },
    },
    {
      type: 'examples',
      items: [
        {
          en: "**Here’s to** a wonderful year!",
          uk: "Вип’ємо за чудовий рік!",
        },
        {
          en: "**Here’s to** friends, old and new. **Cheers!**",
          uk: "За друзів, давніх і нових. За здоров’я!",
        },
        {
          en: "**To** the cook! This was delicious.",
          uk: "За кухаря! Було дуже смачно.",
          note: {
            en: "A shorter form: just “To + noun”.",
            uk: "Коротша форма: просто «To + іменник».",
          },
        },
      ],
    },
    {
      type: 'note',
      kind: 'easy',
      body: {
        en: "A toast in three words: **Here’s to** + something good. “Here’s to summer!” Then everyone says **Cheers!**",
        uk: "Тост у трьох словах: **Here’s to** + щось добре. «Here’s to summer!» А потім усі кажуть **Cheers!**",
      },
    },
    {
      type: 'note',
      kind: 'deeper',
      body: {
        en: "At a formal event, like a wedding, someone may say **I’d like to propose a toast** and end with **Please raise your glasses to the bride and groom!** In everyday chat, **I’ll drink to that!** simply means “I completely agree”, even when nobody is drinking: “No work until January!” — “I’ll drink to that!”",
        uk: "На урочистій події, наприклад на весіллі, хтось може сказати **I’d like to propose a toast** і завершити словами **Please raise your glasses to the bride and groom!** А в звичайній розмові **I’ll drink to that!** означає просто «Я тільки за!», навіть коли ніхто не п’є: «No work until January!» — «I’ll drink to that!»",
      },
    },
    {
      type: 'note',
      kind: 'culture',
      body: {
        en: "In Britain, **Cheers** also means “thank you” and sometimes “bye”. As a toast, it works everywhere. A toast does not need to be with alcohol: tea, juice or hot chocolate are fine. People often look at each other when they clink, and keep the speech very short.",
        uk: "У Британії **Cheers** означає ще й «дякую», а подекуди «бувай». Як тост це слово працює всюди. Тост не обов’язково з алкоголем: чай, сік чи гарячий шоколад теж годяться. Люди часто дивляться одне на одного, коли цокаються, а промову роблять дуже короткою.",
      },
    },
    {
      type: 'write',
      id: 'toast',
      prompt: {
        en: "Write your own toast. It can be to a person, to the year or to a small thing you are grateful for.",
        uk: "Напиши власний тост. Він може бути за людину, за рік або за дрібницю, за яку хочеш подякувати.",
      },
      starters: ["Here’s to ", "To ", "May the new year bring "],
      placeholder: {
        en: "Here’s to…",
        uk: "Here’s to…",
      },
    },
    { type: 'personal', slot: 'final' },
  ],
  takeaway: {
    en: "Here’s to you — to every phrase you have learned, and every one still waiting. Cheers!",
    uk: "За тебе — за кожну фразу, що вже стала твоєю, і за кожну, що ще чекає. Cheers!",
  },
};
