<h1 align="center">💝 Gift App Starter</h1>

<p align="center">
  <b>Turn your messages, inside jokes and photos into a tiny Android app<br>that leads someone you love to a real gift.</b>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-d94a72" alt="MIT license"></a>
  <img src="https://img.shields.io/badge/platform-Android-3ddc84" alt="Android">
  <img src="https://img.shields.io/badge/built%20with-Capacitor-119eff" alt="Capacitor">
  <img src="https://img.shields.io/badge/no%20framework-HTML%20%2F%20CSS%20%2F%20JS-f08aa6" alt="Plain HTML, CSS and JS">
</p>

<p align="center">
  <img src="docs/hero.png" width="860" alt="Three phone screens of the app: a quiz question, a heart-shaped photo on the start screen, and a retro screen that reveals where the gift is hidden">
</p>

## The idea

You're giving your partner a new phone. Before you hand it over, you put a small personal app on their **old** phone.

It plays like a little story. First come some sweet messages. Then a few real-world tasks ("go to the mirror and say…"), a hidden note to find, and a quiz about the two of you. A heart fills up as they get closer to the "reward". Then the app pretends the old phone is **too outdated to show a gift this big**: a fake system dialog appears, then a fake software update fails. Finally a retro "legacy version" screen tells them where to look, and they find the new phone.

Install the same app on the new phone too, and it opens straight to a thank-you screen with your photo and a voice message.

This repository is that app with all the personal content replaced by placeholders. It's a starter template: change one config file, drop in your photos, and build your own.

<p align="center">
  <img src="docs/walkthrough.gif" width="300" alt="Animated walkthrough of the whole flow, from the start screen to the final clue and reward">
</p>

## Ideas

The flow works for any occasion where a small surprise is waiting at the end:

| Occasion | How you could use it |
|---|---|
| 📱 **A new phone as a gift** | The original use case: the old phone "can't handle" the gift, and the clue leads to the new one. |
| 💍 **Anniversary** | A quiz about your years together, ending with where dinner reservations or a gift is hidden. |
| 🎂 **Birthday** | One task for each year of a friendship, or a treasure hunt around the house. |
| 💌 **Long-distance partner or friend** | Send the APK with voice messages and photos, and lead them to a parcel you mailed. |
| 💐 **Proposal** | Memories, a quiz they can't fail, and a final clue that leads to *the* question. |
| 🎓 **Graduation or new job** | A playful "exam" before they get the present. |
| 🧑‍🤝‍🧑 **Best friends** | Inside jokes as quiz questions, and a selfie challenge to remember the day. |
| 🎄 **Holidays** | A digital advent-style hunt: each task unlocks the next hiding place. |

## Features

- **Story-like flow.** Messages, real-life tasks, a secret-code step, a quiz, a selfie and a final clue, in any order you like.
- **Quiz engine.** Multiple choice, free text, hangman-style letter slots, and "pick a number above X" questions. You can write funny wrong-answer replies and set hints that appear after a few tries.
- **Progress heart.** It fills up a little more after each step.
- **In-app selfie.** The front camera opens with a 3-2-1 countdown. The photo is saved on the phone with your caption and the date.
- **Prank ending.** A fake system dialog in Samsung One UI or Pixel style, a fake failing *Software update*, and a retro screen that reveals the hiding place.
- **"New phone" mode.** On a phone with a newer Android version, the app jumps straight to a reward screen.
- **Voice messages.** You can add one to any message, task or reward screen.
- **Resume.** If the app is closed, it asks whether to continue where they left off.
- **Offline and private.** No accounts, no analytics, no network calls.
- **Simple stack.** Plain HTML, CSS and JS with no build step, packaged for Android with [Capacitor](https://capacitorjs.com/).

## Screens

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/01-splash.png" width="180" alt="Start screen"><br><sub><b>splash</b></sub></td>
    <td align="center"><img src="docs/screenshots/02-message.png" width="180" alt="Message"><br><sub><b>message</b></sub></td>
    <td align="center"><img src="docs/screenshots/03-task.png" width="180" alt="Task"><br><sub><b>task</b></sub></td>
    <td align="center"><img src="docs/screenshots/04-progress.png" width="180" alt="Progress heart"><br><sub><b>progress</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/05-code.png" width="180" alt="Secret code"><br><sub><b>code</b></sub></td>
    <td align="center"><img src="docs/screenshots/06-quiz-number.png" width="180" alt="Number question"><br><sub><b>quiz · number</b></sub></td>
    <td align="center"><img src="docs/screenshots/07-quiz-choice.png" width="180" alt="Multiple-choice question"><br><sub><b>quiz · choice</b></sub></td>
    <td align="center"><img src="docs/screenshots/08-quiz-hangman.png" width="180" alt="Hangman question"><br><sub><b>quiz · text (hangman)</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/09-quiz-result.png" width="180" alt="Quiz result"><br><sub><b>quizResult</b></sub></td>
    <td align="center"><img src="docs/screenshots/10-fake-alert.png" width="180" alt="Fake system dialog"><br><sub><b>fakeAlert</b></sub></td>
    <td align="center"><img src="docs/screenshots/11-fake-update.png" width="180" alt="Fake software update"><br><sub><b>fakeUpdate</b></sub></td>
    <td align="center"><img src="docs/screenshots/12-clue.png" width="180" alt="Final clue"><br><sub><b>clue</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/13-reward.png" width="180" alt="Reward screen on the new phone"><br><sub><b>reward</b> (new phone)</sub></td>
    <td align="center"><img src="docs/screenshots/14-resume.png" width="180" alt="Resume prompt"><br><sub><b>resume prompt</b></sub></td>
    <td colspan="2" align="center"><sub>Not shown: the <b>selfie</b> screen, which opens the front camera.</sub></td>
  </tr>
</table>

## Make it yours

<p align="center">
  <img src="docs/make-it-yours.png" width="860" alt="Diagram: www/config.js controls names, texts, the quiz, the clue and colours; www/media/ holds the photo and voice message; capacitor.config.json sets the app name and ID; assets/ holds the icon and launch screen">
</p>

These are the only places you need to edit:

| What | Where |
|---|---|
| Names, all texts, tasks, quiz questions, the final clue, button labels, language | [`www/config.js`](www/config.js) |
| Colours | [`www/config.js`](www/config.js), in the `theme` section |
| Photos and voice messages | [`www/media/`](www/media/): replace `photo.jpg`, add e.g. `message.m4a` |
| App name and app ID | [`capacitor.config.json`](capacitor.config.json) |
| App icon and launch screen | [`assets/`](assets/): `icon-only.png`, `icon-foreground.png`, `icon-background.png`, `splash.png` |

### 1. Content: `www/config.js`

```js
window.GIFT_CONFIG = {
  names: { from: 'Sam', to: 'Alex' },        // {to} and {from} work in every text
  locale: 'en',
  theme: { accent: '#d94a72', bg1: '#fff1f4', bg2: '#ffd9e2', /* … */ },
  screens: [
    { type: 'splash',  photo: 'media/photo.jpg', title: 'For {to}' },
    { type: 'message', emoji: '💌', text: 'Dear {to}, {from} made this surprise just for you…' },
    { type: 'quiz', kind: 'choice', question: 'What was {from} wearing on our first date?',
      options: ['A black T-shirt', 'A white shirt'], correct: 1 },
    // …
    { type: 'clue', title: 'Gift App v1.0 (legacy)', place: 'Look under the blue cushion.' },
  ],
};
```

`screens` is the journey, in order. Add, remove or reorder entries:

| `type` | What it does |
|---|---|
| `splash` | Heart-shaped photo and a title. Tap to start. |
| `message` | A card with an emoji, an optional title and text. |
| `task` | Something to do in real life, confirmed with *Done*. |
| `code` | The player finds a hidden note and types its text (`answer`). |
| `progress` | The heart fills up to `percent`. With `auto: ms` it moves on by itself. |
| `quiz` | `kind: 'choice'`, `'text'` (with `answers`, or a hangman `pattern`) or `'number'`. |
| `quizResult` | A score screen after the quiz. |
| `selfie` | A front-camera selfie with a caption. |
| `fakeAlert` · `fakeUpdate` · `clue` | The prank ending and the final hint (`place`). Remove them if you want a plain ending. |

Other settings in the same file:

- **`ui`** holds every button label. Translate it to use the app in another language, and set `locale` (e.g. `'tr'`, `'de'`) so answers are matched with the right upper/lower-case rules.
- **`alertStyle`** is `'samsung'` or `'pixel'`, so the fake dialog matches the phone the app will run on.
- **`rewardMinAndroid`** and **`reward`** control the "new phone" screen (see below).

Every option is commented in the file.

### 2. Colours

Set four or five colours in `theme` and the whole app follows, including the buttons, the progress heart and the selfie caption.

<p align="center">
  <img src="docs/themes.png" width="860" alt="The same screens in four colour themes: rose, ocean, mint and sunset">
</p>

### 3. Photos and audio: `www/media/`

Replace `photo.jpg` with your own photo. Square photos work best because they are cropped into a heart. For a voice message, add e.g. `message.m4a` and reference it with `audio: 'media/message.m4a'`. If a file is missing, its play button simply doesn't appear.

### 4. App name, ID and icon

```json
{ "appId": "com.yourname.giftapp", "appName": "For Alex", "webDir": "www" }
```

`appId` must be unique on the phone and in reverse-domain style. `npm run sync` copies both values into the Android project. For the icon, replace the PNGs in `assets/` (1024×1024 for icons, 2732×2732 for the splash) and run `npm run icons`. It uses [`@capacitor/assets`](https://github.com/ionic-team/capacitor-assets) to generate every Android size.

### Preview while you edit

```bash
npm start     # serves www/ at http://localhost:5173
```

Use your browser's device toolbar for a phone-sized view. Add `?step=5` to the URL to jump to a screen (numbers start at 0), or `?reward` to see the reward screen.

### The "new phone" trick

1. Set `rewardMinAndroid` to the Android version of the **new** phone (e.g. `15`). The old phone must have a lower version.
2. Install the same APK on both phones.
3. The old phone plays the full journey and ends with the clue. The new phone opens straight to the `reward` screen.

Leave it at `0` to turn this off.

## Build

**Requirements:** [Node.js](https://nodejs.org/) 20+ and [Android Studio](https://developer.android.com/studio), which includes the Android SDK and a JDK 21.

```bash
npm install          # install Capacitor
npm run sync         # apply app name/ID and copy www/ into the Android project
```

Then build the APK in one of these ways:

| | |
|---|---|
| **Android Studio** | `npx cap open android`, then *Build › Build App Bundle(s) / APK(s) › Build APK(s)* |
| **macOS / Linux** | `cd android && ./gradlew assembleDebug` → `android/app/build/outputs/apk/debug/app-debug.apk` |
| **Windows** | `npm run apk` → `<AppName>.apk` in the project folder. `npm run apk:run` also installs and launches it on a connected phone or emulator. |

On Windows, if `JAVA_HOME`/`ANDROID_HOME` aren't set, pass them: `.\build-apk.ps1 -Jdk "C:\Program Files\Android\Android Studio\jbr" -Sdk "$env:LOCALAPPDATA\Android\Sdk"`. If the project path contains non-ASCII characters, which Gradle may not handle, the script builds in a temporary ASCII-only copy automatically.

Run `npm run sync` again after every change to `www/` or `capacitor.config.json`.

**Installing on the phone:** copy the APK to the phone and open it. You may need to allow *Install unknown apps*. With USB debugging on, you can also run `adb install -r app-debug.apk`. A debug build is fine for a personal gift. If you make a signed release build, keep your keystore out of version control: `*.jks` and `*.keystore` are already in `.gitignore`.

## Project structure

```
www/                       the app (plain HTML/CSS/JS)
├─ config.js               ← all your content and settings
├─ media/                  ← your photos and audio
├─ app.js                  screen engine (no need to edit)
├─ style.css               styles; colours come from config.js
└─ index.html
assets/                    ← icon and splash sources (npm run icons)
capacitor.config.json      ← app name and app ID
scripts/apply-identity.mjs copies name/ID into the Android project
build-apk.ps1              one-command APK build on Windows
android/                   native Android project (Capacitor)
docs/                      images used in this README
```

## Privacy

The app asks for camera access only for the selfie screen, and saves selfies only on the phone (`Documents/<photoFolder>/`). It has no analytics, no network calls and no accounts. Everything you put in `config.js` and `media/` stays inside the APK you build.

## License

[MIT](LICENSE). Use it, change it, and make someone smile. 💕
