# Friendsmas 2026

The party site for Friendsmas, season 15, on Saturday 19 December. It has three pages (Episode, Games and Extras), opening credits, a song for every page, a joke box called the writers' room, and a host mode for reading the pitches out on the night.

## What's in this folder

| File | What it does |
| --- | --- |
| `index.html` | The whole website |
| `friendsmas.png` | The Merry Friendsmas artwork printed on the glass ornament (home page and opening credits) |
| `title-the-games.png`, `title-bonus-features.png` | Titles at the top of the Games and Extras pages |
| `title-secret-santa.png` | "The Secret Santa" under "The One With" on the Episode page and at the end of the opening credits |
| `title-episode.png`, `title-music.png` | Section titles on the Episode page |
| `title-previously.png` | "Previously on Funmas…" title (Episode page and opening credits) |
| `title-starring.png` | The cast list (Episode page and opening credits) |
| `theme.mp3` | 8-bit theme, plays over the opening credits |
| `episode.mp3` | Phoebe's Christmas song, plays on the Episode page |
| `games.mp3` | Smelly Cat, plays on the Games page |
| `extras.mp3` | The Ross clip, plays on the Extras page |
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

## On the night: host mode

1. In Netlify, open **Forms**, choose **writers-room** and select **Download as CSV**.
2. On a laptop hooked up to the TV, open the site link with `/#host` on the end (for example `your-site.netlify.app/#host`).
3. Load the CSV (or paste the pitches in, one per line) and select **Start the show**.

| Key | Does |
| --- | --- |
| Right arrow or space | Drumroll, then the next pitch |
| Left arrow | Previous pitch |
| R | Ba-dum-tss |
| A | Applause |
| T | Sad trombone |
| F | Full screen |

## Making changes

The settings you're most likely to change are at the top of the script in `index.html`, under **EDIT ME**:

- `EVENT`: the date, times, address and calendar details.
- `CAST`: the full guest list. The page and the opening credits show `title-starring.png`, and the site only falls back to the `CAST` list as text if that image is missing.
- `CAST_NEW` and `GUEST_STAR`: people who aren't in `title-starring.png`. They show underneath it on the Episode page ("Joining the cast this season" and "Special guest star"), and get their own credit straight after it in the opening credits. If you make a new Starring image with everyone in it, set `CAST_NEW = []` and `GUEST_STAR = ''`.
- `GAMES`: when the games are decided, add them here, for example `{ name: 'Snow blower', about: 'Knock the cotton balls off the cups with a party horn.' }`. The sealed envelopes turn into game cards.
- `TRACKS`: the song for each page. To swap a song, replace the mp3 with a new one of the same name.

Everything else on the page (the description, call sheet and Secret Santa rules) is plain text further down in `index.html`. If the date or details change, update `friendsmas-2026.ics` too, as it has its own copy.

## Good to know

- Phones won't play sound until someone taps the page, so the music starts after the opening credits or when someone opens a page. The Mute button in the menu turns off the music and sound effects, and Unmute brings them back. Each phone or computer remembers its own choice. Host mode always plays its sound effects.
- The opening credits show once per phone. To watch them again, go to **Extras** and choose **Replay the opening credits**.
- On iPhones, the little sound effects (the ornament jingle and the soundboard) are muted when the silent switch is on. The songs still play.
- The preview picture that shows when you share the link is set to the site's full address, https://friendmas-2026.netlify.app. If the site moves to a new address or domain, change the `og:url` and `og:image` lines near the top of `index.html` to match.
- The page asks search engines not to list it, but anyone with the link can see the address.
