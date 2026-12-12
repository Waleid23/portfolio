# Build Log: Extra Artifact (Hoopists)

**AI used:** Claude Code (in VS Code)

An older project of mine that I rebuilt from scratch. It started as a Streamlit
app for comparing NBA players and is now a basketball trivia game and stats
site.

## What I did

1. **Reviewed the old project.** Asked Claude Code whether my old Streamlit app
   was any good. It found real problems: two tabs showed hardcoded "live"
   scores and leaders, search only covered active players, and players traded
   mid-season had their seasons counted twice.

2. **Rebuilt the data side in Python.** The NBA's stats site blocks automated
   requests from my network (and from cloud servers), so I switched to a public
   Kaggle dataset built from Basketball-Reference. A Python pipeline
   (SQLAlchemy) cleans it into a SQLite database: one row per season for traded
   players, and stats that weren't recorded in early eras stay "not recorded"
   instead of becoming zeros.

3. **Built a Next.js website.** Player pages with season-by-season stats,
   side-by-side career comparisons with a scoring chart, and a search that
   ignores accents ("jokic" finds Jokić).

4. **Turned it into a game.** You're dealt five real NBA seasons since 1985 and
   one stat, and rank the players 1 to 5. Rounds are built and scored on the
   server, so the answers never reach the browser. Easy uses the top 250
   scorers of the era; Hard uses anyone with 400+ games.

5. **Got a face on every card.** NBA.com was missing photos for some players, so
   the game uses freely licensed photos from Wikimedia Commons, found through
   Wikidata, with a credits page. Wikimedia rate-limited me at first, so I
   slowed the script down and only fetched photos the game actually uses.

6. **Picked a design.** Compared several rounds of mockups (different layouts,
   then fonts and colours, then game formats) and chose a navy-and-gold design
   where you rank one player at a time on a big photo card.

7. **Fixed confusing scoring.** The score used to count pairs of players in the
   right order, so a round with every card wrong could still say 60%. I changed
   it to "X of 5 in the right spot".

8. **Tested it.** 33 Python tests and 43 web tests, including tests that check
   career totals against the record books (Jordan: 1,072 games, 32,292 points).
   I also played full rounds on a phone-sized screen.

9. **Deployed it.** Moved from Streamlit to Vercel and pushed the updates
   myself. Moved the project out of my iCloud Desktop after iCloud started
   making duplicate files.

## Links
- Live site: https://hoopists.vercel.app
- Repo: https://github.com/Waleid23/hoopists-app
