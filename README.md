# 😆 EmojiSense – Intelligent Emoji Suggestion Extension

**EmojiSense** is a Chrome extension that reads your facial expression through the webcam and suggests matching emojis.

> Most of us unknowingly make the face of the emoji we are looking for. EmojiSense turns that face into the search.

https://github.com/user-attachments/assets/0de423ff-7624-4552-88a3-9c4c34e1be3a



## Features

- 📧 **Inside Gmail** – a "by your face" row is added to Gmail's own emoji picker
- 🌍 **On any site** – open the popup and click an emoji to insert it into the focused text field (or copy it to the clipboard)
- 📷 Real-time expression recognition: happy, sad, angry, surprised, neutral, fearful and disgusted
- ❄️ Freeze button, so suggestions stay put while you choose
- 🌙 Dark mode
- 🔒 The camera image is processed on your computer and is never sent anywhere

## Installation

Requires Chrome 116 or newer.

1. Download or clone this repository
2. Open `chrome://extensions` and turn on **Developer mode**
3. Click **Load unpacked** and select the project folder
4. Open the extension popup once and allow camera access
5. Reload Gmail if it is already open

The face detection models are downloaded from the face-api.js repository, so an internet connection is needed.

## How it works

[face-api.js](https://github.com/justadudewhohacks/face-api.js) scores the expression in the camera image. Each emoji has its own emotion vector, and the five emojis closest to yours (Euclidean distance) are suggested.

| File | Role |
|---|---|
| `popup.html`, `extension.js`, `emotion-detector.js` | The popup |
| `gmail.js` | Adds the suggestion row to Gmail's emoji picker |
| `offscreen.js`, `background.js` | Run the camera for Gmail, only while the picker is open |
| `emotions-profile.js` | Emotion vector per emoji and the matching |

The Gmail row relies on the structure of Gmail's page, so a Gmail redesign may require an update.

---

<img width="1672" height="941" alt="ChatGPT Image Jun 9, 2026, 10_12_53 PM" src="https://github.com/user-attachments/assets/c6d5e907-bc18-4523-ac23-4219011912e9" />
