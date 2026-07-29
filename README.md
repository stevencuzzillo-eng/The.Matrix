# THE MATRIX: LIBATIONS — GitHub Pages setup

## 1. Add your own files

Keep these exact filenames:

### Images
- `assets/images/red-ending.jpg` — Neo or Morpheus acceptance image
- `assets/images/blue-ending.jpg` — Agent Smith decline image

### Audio
- `assets/audio/phone-ring.mp3` — used for both calls
- `assets/audio/background.mp3` — begins after the first call is answered

### Main title font
- `assets/fonts/matrix.ttf`

Only the words **THE MATRIX** use this font. All other text uses the green IBM Plex Mono computer font.

## 2. Edit party details

Open `config.js` and update the date, time, address, dress code and RSVP URL.

## 3. Personalise each guest link

Add the guest name to the end of the URL:

`https://YOUR-USERNAME.github.io/matrix-libations/?name=James`

Examples:

- `?name=James`
- `?name=Sarah`
- `?name=Alex%20Smith`

The name appears in the opening message, homepage system information, final call and identity verification.

## 4. Mobile audio behaviour

The opening starts automatically with **WAKE UP, [NAME]...**. After the typing finishes, the guest taps **TOUCH TO FOLLOW THE WHITE RABBIT**. That tap gives the phone browser permission to play the ringtone, so the first phone call rings reliably on iPhone and Android.

## 5. Upload to GitHub

1. Create a new GitHub repository.
2. Upload everything inside this folder to the repository root.
3. Go to **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select `main` and `/(root)`.
6. Save.

## Rain revision

This version restores brighter, continuous code streams with glowing white-green heads and long fading trails. The background rain stays restrained behind content, then accelerates and brightens during transport sequences.


## Final acceptance transition
After the guest accepts, the site now runs a second full-screen construct-loading sequence. Matrix code intensifies, perspective rows rush toward the viewer, the environment boots, and only then does the final image materialise.
