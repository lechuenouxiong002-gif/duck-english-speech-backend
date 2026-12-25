# DUCK ENGLISH PRACTICE v2

Mobile-first vocabulary practice for Duck English Class.

## Included in this build
- All 24 category tiles are always open.
- Fully populated starter vocabulary banks: Animals, Family, Colors (25 words each).
- 12 activity interfaces and exercise mechanics, grouped 4 + 5 + 3.
- Group thresholds: Group 1 requires 2/4; Group 2 requires 2/5; Group 3 requires 1/3.
- Final Quiz unlocks after all group thresholds and requires 80%.
- Look & Learn and Listen & Repeat with word navigation, IPA/meaning/example, and browser text-to-speech.
- Record & Compare: microphone recording, playback, and Azure Speech pronunciation assessment integration.
- My Own Vocabulary, local progress, XP, and JSON export/import.

## Important content scope
This package currently contains complete 25-word banks for Animals, Family, and Colors. The other 21 category tiles are intentionally open, but their vocabulary banks must still be added. They will prompt the student to choose a populated category or create a custom set. Do not advertise 24 complete vocabulary banks yet.

## GitHub Pages
1. Upload `index.html` to the root of your GitHub repository.
2. Settings → Pages → Deploy from a branch → `main` → `/(root)`.
3. GitHub Pages serves the static frontend only.

## Pronunciation scoring setup
GitHub Pages cannot run Node.js routes. Deploy `server.js` separately to a Node.js hosting provider.
1. Create an Azure AI Speech resource in a supported region.
2. Deploy this folder's `server.js` and `package.json` to a Node.js host.
3. Set backend environment variables: `SPEECH_KEY`, `SPEECH_REGION`, and `ALLOWED_ORIGIN`.
4. The backend exposes `/api/speech-token`; it never sends the Azure subscription key to the browser.
5. Edit `config.js` and set `window.SPEECH_API_BASE = "https://YOUR-BACKEND-HOST"` (replace with your real backend URL).
6. Open the site over HTTPS and allow microphone access.

The app requests Azure Pronunciation Assessment with HundredMark grading and Phoneme granularity. A real score appears only when Azure returns a valid assessment. The app's browser TTS voice is a listening aid and may vary by device; for production, use recorded reference audio from a consistent speaker.

## Local run
- `npm install`
- `npm start`
- Open `http://localhost:3000`

## Privacy and student data
Progress is stored locally in the student's browser. Use Export JSON to back up a student's progress before clearing browser data or changing devices. This build does not include teacher accounts or cloud synchronization.
