# Friendsmas 2026

The party site for Friendsmas, season 15, on Saturday 19 December. It has three pages (Episode, Games and Extras), opening credits, a song for every page, a joke box called the writers' room, a Spanish version, and a host app for running the night.

## What's in this folder

| File | What it does |
| --- | --- |
| `index.html` | The whole website |
| `host.html` | The host app for the night (pitches, Secret Santa, games, soundboard) |
| `host-manifest.json`, `host-sw.js`, `host-icon-*.png` | Let the host app install on your phone's home screen and open without the browser bars |
| `friendsmas.png` | The Merry Friendsmas artwork printed on the glass ornament (home page and opening credits) |
| `title-the-games.png`, `title-bonus-features.png` | Titles at the top of the Games and Extras pages |
| `title-secret-santa.png` | "The Secret Santa" under "The One With" on the Episode page and at the end of the opening credits |
| `title-episode.png`, `title-music.png` | Section titles on the Episode page |
| `title-previously.png` | "Previously on Funmas…" title (Episode page and opening credits) |
| `title-starring.png` | The cast list (Episode page and opening credits) |
| `title-*-es.png` | Spanish versions of the seven title images above, used when the site is in Spanish |
| `theme.mp3` | 8-bit theme, plays over the opening credits |
| `episode.mp3` | Phoebe's Christmas song, plays on the Episode page |
| `games.mp3` | Smelly Cat, plays on the Games page |
| `extras.mp3` | The Ross clip, plays on the Extras page |
| `game1.mp3` | Out of My Mind (B.o.B and Nicki Minaj). Plays when someone opens the Game 1 envelope, and it's in the host app's music for running Snatch the Bob |
| `game2.mp3` | Head, Shoulders, Knees and Toes (Toddler Techno). Plays when someone opens the Game 2 envelope, and it's in the host app's music for running Head, Shoulders, Knees and Cup |
| `game3.mp3` | The Merry Christmas Vine. Plays on repeat when someone opens the Game 3 envelope, and it's in the host app's music (also on repeat) for running Candle Blow Out |
| `game4.mp3` | Piedra Papel o Tijera. Plays when someone opens the Game 4 envelope, and it's in the host app's music for running the Rock Paper Scissors Cheer Squad |
| `friendsmas-2026.ics` | The calendar invite behind "Add to calendar" |
| `preview.jpg` | The picture that shows when the link is shared in a chat |
| `README.md` | This file |

## Putting it live on Netlify

There are no settings to fill in. It's a plain website with no build step, so it doesn't need environment variables, a build command or anything else.

1. Log in to Netlify first (or sign up, it's free). Sites dropped while logged out are deleted within an hour unless you claim them.
2. Go to app.netlify.com/drop and drop in the zip (or this folder).
3. Open the new site in Netlify, go to **Forms** and select **Enable form detection**.
4. Drop the zip in again, on the site's **Deploys** page. Form detection only kicks in from the next upload, so the joke box won't save anything until you do this.
5. Open the site and send a test pitch from the writers' room. It should turn up in Netlify under **Forms**, in **writers-room**.

You can change the site's name in its Netlify settings so the link reads nicely. Do it before you send the link out, because the old link stops working once you rename it.

If you'd rather deploy from GitHub, leave the base directory and build command empty, set the publish directory to the folder with `index.html` in it, and don't add any environment variables.

To update the site later, open it in Netlify, go to **Deploys** and drop the new zip or folder there.

## The writers' room (joke box)

- Every pitch lands in Netlify under **Forms**, in **writers-room**.
- Netlify's spam filter catches some pitches, especially test ones. Pitches in the spam list don't email you and aren't in the CSV. To rescue one, switch the list to **Spam submissions**, tick it and select **Mark as verified**.
- Check the spam list before you download the CSV on the night.
- To get an email for each new pitch, go to **Forms** > **Submission notifications**.

## On the night: the host app

The host app is at your site link with `/host.html` on the end (for example `https://friendmas-2026.netlify.app/host.html`). Guests never see a link to it.

**Put it on your phone:** open that link in Safari, tap **Share**, then **Add to Home Screen**. On Android, open it in Chrome and select **Install app**. It opens full screen like a normal app, keeps the screen on while it's open, and remembers where you're up to if the phone locks.

What's in it:

- **Pitches:** in Netlify, open **Forms**, then **writers-room**, check the spam list, then select **Download as CSV**. In the app, select **Load the CSV**, then **Start reading**. Each pitch gets a drumroll before it appears.
- **Secret Santa:** select **Pick the next person** to choose who opens their present next. Tap a name to mark them as not here. Use **Undo last pick** if you tap by mistake.
- **Games:** a timer (30 seconds to 5 minutes, with a buzzer at the end), a scoreboard you can rename and add teams to, and **Pick at random** to choose who goes first.
- **Sounds:** drumroll, ba-dum-tss, applause, sad trombone, wrong answer, ta-da, ding, sleigh bells, Jingle Bells and the four songs from the site.

To show it on the TV, use screen mirroring from your phone, or open the link on a laptop plugged into the TV and select the full screen button.

On a laptop, these keys work too:

| Key | Does |
| --- | --- |
| Right arrow or space | Next pitch (on Pitches), start or pause the timer (on Games) |
| Left arrow | Previous pitch |
| D | Drumroll |
| R | Ba-dum-tss |
| A | Applause |
| T | Sad trombone |
| F | Full screen |
| L | Switch between English and Spanish |

The old `/#host` link now opens the host app.

To change the Secret Santa names or the starting teams, edit `PEOPLE` and `TEAMS` near the top of the script in `host.html`.

## The Spanish version

- The **Español** button in the menu (and **Ver en español** on the opening screen) switches the whole site to Colombian Spanish: every page, the opening credits, the games and their demos, the writers' room, the excuse generator, the gift ideas and the quiz. The same button then reads **English** to switch back.
- Phones set to Spanish open the site in Spanish automatically. Everyone else gets English. Each phone remembers the last choice.
- Pitches arrive in Netlify in whatever language the guest wrote them in. The prompt they answered is saved with them in the language they saw it in.
- Song titles stay in English (they're the real song names), except the theme and Phoebe's song, which are translated.
- The host app has its own Español / English button in its top bar, so it's there on every tab (on a laptop, press L). It remembers its own choice, separate from the site.

## Making changes

The settings you're most likely to change are at the top of the script in `index.html`, under **EDIT ME**:

- `EVENT`: the date, times, address and calendar details.
- `CAST`: the full guest list. The page and the opening credits show `title-starring.png`, and the site only falls back to the `CAST` list as text if that image is missing.
- `CAST_NEW` and `GUEST_STAR`: people who aren't in `title-starring.png`. They show underneath it on the Episode page ("Joining the cast this season" and "Special guest star"), and get their own credit straight after it in the opening credits. If you make a new Starring image with everyone in it, set `CAST_NEW = []` and `GUEST_STAR = ''`.
- `GAMES`: the games you've revealed, for example `{ name: 'Snatch the Bob', about: 'Everyone plays in a bob wig…' }`. Each one shows as an opened card on the Games page. Each game so far has a stick-figure animation (`demo: 'bob'`, `'cup'`, `'candle'` and `'cheer'`), a song that plays when the envelope is opened (`song: 'game1'` to `'game4'`), and `sealed: true` so it starts as an envelope. Remove `sealed: true` to show a game already open.
- `SEALED_ENVELOPES`: the games still to come (just the Final round now). Take one off this list each time you add a game to `GAMES`.
- `TRACKS`: the song for each page and game. To swap a song, replace the mp3 with a new one of the same name. A track with `loop: true` plays on repeat (the Candle Blow Out one does).

Everything else on the page (the description, call sheet and Secret Santa rules) is plain text further down in `index.html`. If the date or details change, update `friendsmas-2026.ics` too, as it has its own copy.

**Keeping the Spanish in step:** each piece of text on the page has its Spanish beside it in a `data-es="…"` attribute, so if you change a sentence, change its `data-es` too. In the script, games have `name_es` and `about_es`, tracks have `title_es` and `where_es`, and the lists ending in `_ES` (prompts, excuses, gift ideas, quiz and so on) are the Spanish copies of the English lists, in the same order. If you add a new game, give it a `name_es` and `about_es` too, or Spanish visitors will see the English.

## Good to know

- Phones won't play sound until someone taps the page, so the music starts after the opening credits or when someone opens a page. The Mute button in the menu turns off the music and sound effects, and Unmute brings them back. Each phone or computer remembers its own choice. The host app has its own sounds and isn't affected by Mute.
- The opening credits show once per phone. To watch them again, go to **Extras** and choose **Replay the opening credits**.
- On iPhones, the little sound effects (the ornament jingle and the soundboard) are muted when the silent switch is on. The songs still play.
- The preview picture that shows when you share the link is set to the site's full address, https://friendmas-2026.netlify.app. If the site moves to a new address or domain, change the `og:url` and `og:image` lines near the top of `index.html` to match.
- The page asks search engines not to list it, but anyone with the link can see the address.
