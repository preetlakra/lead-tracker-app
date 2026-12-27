# Leads Tracker – Chrome Extension

A small Chrome extension for saving leads. Type in a link or grab the URL of the tab you're on, and keep the list in the extension's popup.

## Features

- **Save input** – add whatever you type in the text box to your list
- **Save tab** – add the URL of the current tab in one click
- **Clickable list** – each saved link opens in a new tab
- **Delete all** – double-click the button to clear the list
- **Persistent** – leads are kept in `localStorage`, so they are still there after you close the popup

## Installation

1. Download this repository (**Code → Download ZIP**, then unzip it) or clone it:

   ```bash
   git clone https://github.com/preetlakra/lead-tracker-chrome-extention.git
   ```

2. Open `chrome://extensions` in Chrome.
3. Turn on **Developer mode** (top right).
4. Click **Load unpacked** and select the project folder.
5. Pin **Leads tracker** from the extensions menu for quick access.

There is no build step; Chrome loads the files as they are.

## Usage

| Button | Action |
| --- | --- |
| **SAVE INPUT** | Click to save the text in the input box |
| **SAVE TAB** | Click to save the current tab's URL |
| **DELETE ALL** | **Double-click** to delete every saved lead |

You can leave out `https://` when typing a link: `google.com` opens `https://google.com`. Blank input is ignored.

## Project structure

```
├── manifest.json    # Extension configuration (Manifest V3)
├── index.html       # Popup markup
├── index.css        # Popup styles
├── index.js         # Saving, displaying and deleting leads
├── icon.png         # Toolbar icon
├── package.json     # Vite scripts for optional local preview
└── vite.config.js   # Vite configuration
```

## Local preview (optional)

To work on the popup's look as a normal web page:

```bash
npm install
npm start
```

**SAVE TAB** only works when the project is loaded as an extension, because it uses the `chrome.tabs` API.

## Permissions and privacy

The extension requests the `tabs` permission to read the current tab's URL when you click **SAVE TAB**. Leads are stored only in your browser; the extension doesn't send them anywhere.

## Built with

HTML, CSS, JavaScript and the Chrome Extensions API. Based on a project from [Scrimba's Learn JavaScript course](https://scrimba.com/learn-javascript-c0v).
