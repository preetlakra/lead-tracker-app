# Leads Tracker

A small web app for saving links. Leads are stored in a Firebase Realtime Database, so the same list shows up on every device.

It started as a Chrome extension that kept leads in the browser, and was then converted into a web app you can install on your phone.

**Live app:** https://preetlakra.github.io/lead-tracker-app/

## Features

- **Save input** – add whatever you type in the text box to your list
- **Clickable list** – each saved link opens in a new tab
- **Delete all** – double-click the button to clear the list
- **Synced** – leads are saved online, so your phone and computer share one list
- **Installable** – add it to your phone's home screen and open it like an app

## Add it to your iPhone home screen

1. Open the [live app](https://preetlakra.github.io/lead-tracker-app/) in Safari.
2. Tap the **Share** button.
3. Tap **Add to Home Screen**, then **Add**.

The app needs an internet connection to load and sync your leads.

## Usage

| Button | Action |
| --- | --- |
| **SAVE INPUT** | Click to save the text in the input box |
| **DELETE ALL** | **Double-click** to delete every saved lead |

You can leave out `https://` when typing a link: `google.com` opens `https://google.com`. Blank input is ignored.

## Run it locally

```bash
git clone https://github.com/preetlakra/lead-tracker-app.git
cd lead-tracker-app
npm install
npm start
```

Then open http://localhost:5173. The local version uses the same database as the live app.

## Use your own database

1. Create a project in the [Firebase console](https://console.firebase.google.com) and add a **Realtime Database**.
2. Copy the database URL from the **Data** tab.
3. Replace `databaseURL` in `index.js` with it.

## Privacy

The app has no login, and everyone who opens it uses the same list. Don't save anything private in it. The database URL is visible to every visitor; access is controlled by the Realtime Database **Rules** in Firebase, not by hiding the URL.

## Project structure

```
├── index.html          # Page markup
├── index.css           # Styles
├── index.js            # Firebase connection; saving, displaying and deleting leads
├── site.webmanifest    # Name and icons for the installed app
├── *.png, favicon.ico  # App icons
└── package.json        # Vite scripts for running locally
```

GitHub Pages serves these files as they are, with no build step.
