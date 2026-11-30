// =====================================================================
//  GIFT APP CONFIG — the only code file you need to edit.
//
//  - Names, texts, tasks, quiz questions, colours and button labels live here.
//  - Put your photos and audio files in www/media/ and reference them below.
//  - Anywhere in a text, {to} becomes the recipient's name and {from} yours.
//  - Preview any screen in a browser with  index.html?step=N  (N starts at 0).
//
//  App name and app ID are set in capacitor.config.json (see README).
// =====================================================================
window.GIFT_CONFIG = {
  names: { from: 'Sam', to: 'Alex' },

  // Language used for lower/upper-casing answers and formatting dates
  // ('en', 'tr', 'de', ...). Translate the `ui` labels below as well.
  locale: 'en',

  theme: {
    accent: '#d94a72',     // buttons, highlights, heart fill
    accent2: '#f08aa6',    // borders, gradient end
    bg1: '#fff1f4',        // background gradient (top)
    bg2: '#ffd9e2',        // background gradient (bottom)
    text: '#3b2229',
    muted: '#8a6470',
  },

  // Selfies are saved on the phone under Documents/<photoFolder>/
  photoFolder: 'GiftApp',

  // Look of the fake system dialog: 'samsung' (One UI) or 'pixel' (Material 3).
  // Pick the brand of the phone the app will run on.
  alertStyle: 'samsung',

  // "New phone" reveal: if the app is opened on Android >= this version it skips
  // straight to the `reward` screen. 0 = off. Example: install the app on the old
  // phone AND on the new phone you are giving, and set this to the new phone's
  // Android version (e.g. 15).
  rewardMinAndroid: 0,

  // ------------------------------------------------------------------
  //  SCREENS — shown in this order. Available types:
  //  splash, message, task, code, progress, quiz, quizResult, selfie,
  //  fakeAlert, fakeUpdate, clue.  Every screen may have an optional
  //  `audio: 'media/xyz.m4a'` (message, task) — the button hides itself
  //  if the file is missing.
  // ------------------------------------------------------------------
  screens: [
    { type: 'splash', photo: 'media/photo.jpg', title: 'For {to}' },

    { type: 'message', emoji: '💌',
      text: 'Dear {to}, {from} made this little surprise just for you. Ready? Let’s begin!' },

    { type: 'message', emoji: '✨', title: 'A small confession',
      text: 'I had good days before I met you, but something was always missing. Since you, my days feel complete.' },

    // task: the player does something in real life, then taps "Done"
    { type: 'task', number: 1,
      text: 'Go to the nearest mirror, take a good look and say out loud: “I AM AMAZING!”' },

    // progress: the heart fills up from the previous progress screen's value
    { type: 'progress', percent: 20, text: 'First task done. You are getting closer to your gift.' },

    { type: 'message', emoji: '🌙',
      text: 'What you see in the mirror is only half of what I see every day.' },

    { type: 'task', number: 2,
      text: 'Write {from} a short love note and hide it under their pillow 💌' },

    { type: 'progress', percent: 40, text: 'Thank you for the note 💌 Keep going!' },

    // code: the player must find something and type the answer (case-insensitive)
    { type: 'code', number: 3,
      text: 'One of the gifts has a hidden note inside. Find it and type what it says.',
      answer: 'Little star', hint: 'Hint: check the smallest box. The note has two words.' },

    { type: 'progress', percent: 60, text: 'You found it! More than halfway there.' },

    // ---------------- QUIZ ----------------
    { type: 'message', emoji: '📝', title: 'A tiny quiz',
      text: 'Before the gift, a 5-question quiz. No cheating 😄' },

    // kind: 'number' -> a number greater than `min`, or any word in `acceptWords`
    // kind: 'choice' -> multiple choice; `correct` is the index of the right option (starts at 0)
    // kind: 'text'   -> free text; correct if it contains one of `answers`,
    //                   or give a `pattern` for hangman-style letter slots
    // hint: shown after 3 wrong answers (2 for choice); change with `hintAfter`
    { type: 'quiz', kind: 'number',
      question: 'Out of 10, how much does {from} love {to}?',
      min: 10, acceptWords: ['infinity', 'infinite', '∞'],
      lowMsg: 'Only {n}? 🥺 Think again.',
      wrong: ['Answer not accepted 🙅', '{from} is heartbroken by that answer 😢', 'Wrong! Try again'],
      hint: 'Hint: 10 is far too small for this question 😉',
      rightMsg: 'That’s it! Correct 💖' },

    { type: 'quiz', kind: 'choice',
      question: 'What was {from} wearing on our first date?',
      options: ['A black T-shirt', 'A navy sweater', 'A white shirt', 'A checked flannel shirt'],
      correct: 2,
      hint: 'Hint: it was bright white 🤍' },

    { type: 'quiz', kind: 'choice',
      question: 'What does {from} love most about {to}?',
      options: ['Your smile', 'Your kindness', 'Your mischief 😈', 'Your cooking', 'All of the above'],
      correct: 4,
      hint: 'Hint: picking just one is impossible 😍' },

    { type: 'quiz', kind: 'text',
      question: 'What is {from}’s answer to “How long will you love me?”',
      pattern: 'Always', lang: 'en',   // one underline per letter; spaces and punctuation shown
      hint: 'Hint: one word, six letters ♾️' },

    { type: 'quiz', kind: 'choice',
      question: 'Which of these have we NEVER done together?',
      options: [
        'Binge-watched a whole series in a weekend',
        'Got lost on a road trip',
        'Cooked a disastrous dinner',
        'Got tired of each other',
        'Danced in the kitchen',
      ],
      correct: 3,
      wrong: ['We did that! Don’t you remember? 😄', 'We did that one too 🥰 Look again'],
      hint: 'Hint: it never happened, and it never will 💞' },

    { type: 'quizResult', title: 'You passed!',
      textPerfect: 'Not a single mistake. You know {from} by heart 💯',
      textWrong: 'You made {n} mistakes, but {from} didn’t write them down 😄' },

    { type: 'progress', percent: 80, text: 'You’re doing great! Your gift is very close.' },

    { type: 'message', emoji: '🤩', title: 'Excited?',
      text: 'Show me that excitement with a selfie!' },

    // selfie: the front camera opens inside the app; photos are saved to
    // Documents/<photoFolder>/ on the phone
    { type: 'selfie',
      title: 'Excitement selfie 📸',
      text: 'Show the camera your most excited face!',
      caption: 'Old camera, brand-new excitement 💕',               // printed under the photo
      retryText: 'Camera quality too low 😕 Please show more excitement!',   // after the 1st photo
      afterText: 'There it is! Old camera, but you still look wonderful 😍' }, // after the 2nd photo

    // auto: moves on by itself after this many ms (used right before the fake alert)
    { type: 'progress', percent: 99, title: 'Loading your gift…', text: 'Almost there 💝', auto: 900 },

    // fakeAlert: looks like a real system dialog — part of the joke
    { type: 'fakeAlert',
      title: 'App not supported',
      text: 'This device can’t display a gift this big. Update Android or switch to a newer device to view it.',
      cancel: 'Cancel', ok: 'Update Android' },

    // fakeUpdate: a fake "Software update" settings screen that fails
    { type: 'fakeUpdate',
      checking: 'Checking for updates…',
      failTitle: 'Can’t update Android',
      failText: 'No newer Android version is available for this device.',
      wink: 'Don’t worry, {from} already solved this problem 😉',
      continueText: 'Continuing with the old version…' },

    // clue: final retro "old version" screen that tells where the real gift is
    { type: 'clue',
      title: 'Gift App v1.0 (legacy)',
      text: 'This version can’t show the gift on screen. But it can tell you where it is:',
      place: 'Look under the blue cushion in the living room.' },
  ],

  // Shown instead of the screens when rewardMinAndroid is reached (the new phone)
  reward: {
    title: 'Now supported ✓',
    text: 'Enjoy your new phone, {to}. I love you.',
    photo: 'media/photo.jpg',
    audio: 'media/message.m4a',   // optional; the button hides if the file is missing
  },

  // ------------------------------------------------------------------
  //  UI LABELS — translate these if your app is not in English.
  // ------------------------------------------------------------------
  ui: {
    back: '‹ Back',
    next: 'Next ›',
    tapToStart: 'tap to start',
    task: 'Task',
    done: 'Done ✓',
    check: 'Check',
    answer: 'Answer',
    typeHere: 'type here',
    typeAnswer: 'type your answer',
    correct: 'Correct! 💖',
    tryAgain: 'Not quite, try again',
    wrongDefaults: ['Not quite, try again', 'Hmm… are you sure? 🤔', 'Close, try again'],
    quizLabel: 'Quiz · Question {no}/{total}',
    tapSlots: 'tap the lines to type',
    lettersLeft: '{n} more letters',
    score: 'Your score:',
    finalTask: 'Final task',
    shoot: '📸 Take photo',
    retakeForced: '📸 Take it again',
    retake: '🔄 Retake',
    niceShot: 'You look great 😍 Tap next when ready!',
    cameraError: 'Couldn’t open the camera. No problem, just tap next 😊',
    progressTitle: 'Getting closer to your gift',
    playAudio: '▶ Play my message',
    playAgain: '▶ Play again',
    pauseAudio: '❚❚ Pause',
    resumeAudio: '▶ Resume',
    updateTitle: 'Software update',
    close: 'Close',
    welcomeBack: 'Welcome back',
    resumeQuestion: 'Do you want to continue where you left off?',
    resumeContinue: 'Continue where I left off',
    resumeRestart: 'Start over',
  },
};
