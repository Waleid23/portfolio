# Build Log: Artifact 1 (Portfolio)

**Chat AI used:** Claude (free web chat)

## What I asked and what changed

1. **Asked Claude to build the site.** I asked for a simple front-end-only portfolio with a dark background, blue accents, a short about-me section, and five clickable cards that explain each artifact. Claude gave me `index.html`, `style.css`, and `script.js`.

2. **Personalized the about-me section.** I added my name, major, and interests in `index.html`. After filling it in, the wording repeated itself ("interested in building I'm interested in..."), so I asked Claude to fix it. I also removed a note-to-self line that would have shown up on the public site.

3. **Replaced the placeholder ideas.** I edited `script.js` myself to swap the example ideas for my own: a study app (Artifact 2), a homework planner (Artifact 3), an expense tracker (Artifact 4), and an AI study assistant (Artifact 5). They stay as placeholders with empty links and reflections until I build them.

4. **Wrote the Artifact 1 reflection** in `script.js`.

## Deployment
- Live site: https://waleid23.github.io/portfolio/

---

# Build Log: Artifact 2 (Calorie Tracker)

**AI used:** Claude Code (in the terminal)

## What I asked and what changed

1. **Asked Claude Code to build the tool.** My first message got cut off, but Claude Code guessed what I meant and built a small Python command-line tool that logs foods and adds up my calories for the day.

2. **Tested it myself.** I added two foods and checked that the daily total came out to 555.

3. **Kept my data private.** I added a `.gitignore` so my food log stays on my computer and never goes to GitHub.

4. **Pushed it to GitHub myself.** Auto mode blocked the push, which taught me the difference between git on my computer and GitHub online. I ran `git push` myself.

5. **Updated the portfolio.** I replaced the Study App placeholder (Artifact 2) with the Calorie Tracker card in `script.js`, then added its link and reflection and set it to Complete.

## Link
- Repo: https://github.com/Waleid23/calorie-tracker

---

# Build Log: Artifact 3 (Calorie Tracker + Claude Estimates)

**AI used:** Claude Code (in the terminal), plus Claude as part of the tool itself

## What I asked and what changed

1. **Extended the calorie tracker.** When I log a food without a calorie number, the tool now asks Claude to estimate it.

2. **Kept the model's job small.** Claude only replies with a number. My code checks that it's a whole number from 1 to 5000 before saving it.

3. **Tested it myself.** I logged a can of Coke without a number. Claude estimated 140, which matched the label.

4. **Updated the portfolio.** I replaced the Homework Planner placeholder (Artifact 3) with this card in `script.js`, then added its link and reflection and set it to Complete.

## Link
- Repo: https://github.com/Waleid23/calorie-tracker

---

# Build Log: Artifact 4 (Grade Calculator) — In Progress

**AI used:** Claude Code (in the terminal)
**Team:** Waleid Sami and Zakariya

## What we did so far

1. **Picked an idea together.** We brainstormed ideas and chose a grade calculator for a friend that shows what score they need on their next exam to reach their goal grade.

2. **Set up the shared repository.** I created our shared repo with a plan and a starter skeleton.

3. **Updated the portfolio.** I replaced the Expense Tracker placeholder (Artifact 4) with the Grade Calculator card in `script.js`, set it to In Progress, and added a progress note that shows in the details popup until the reflection is written.

## Next steps
- Ask our friend how their class is graded.
- Each build our part on our own branch.

## Link
- Repo: https://github.com/Waleid23/grade-calculator

---

# Build Log: Artifact 4 (Grade Calculator) — Complete

**AI used:** Claude Code (in the terminal)
**Team:** Waleid Sami and Zakariya

## What we did

1. **Asked our friend first.** Before building, I asked how their class is graded. Their answers decided the features, like dropping the lowest quiz and the late homework penalty.

2. **Shared one plan.** We kept their answers in the repository so both of our agents worked from the same plan.

3. **Combined our work with branches and pull requests.** Each of us built our part on our own branch and merged it through pull requests.

4. **Tested it with our friend.** Our friend tried it and loved it.

5. **Updated the portfolio.** I set the Grade Calculator card in `script.js` to Complete, replaced the progress note with the reflection, and kept the repository link (the card only has room for one link).

## Links
- Live site: https://waleid23.github.io/grade-calculator/
- Repo: https://github.com/Waleid23/grade-calculator

---

# Build Log: Artifact 5 (Sorz, formerly SubTrack) — Week 1

**AI used:** Claude Code (in the terminal)

## What I did so far

1. **Picked an idea.** I chose a subscription tracker web app for tracking subscriptions, free trials, spending, and shared plans split with friends.

2. **Asked potential users first.** I asked people what they pay for and what bothers them about keeping track of it.

3. **Chose the stack.** Next.js for the app, Supabase for the database, and Vercel for hosting.

4. **Wrote a plan.** I broke the work into weekly pieces.

5. **Updated the portfolio.** I replaced the AI Study Assistant placeholder (Artifact 5) with the Artifact 5 card in `script.js`, set it to In Progress, and added a progress note that shows in the details popup until the reflection is written.

## Next steps
- Build the first weekly piece of the plan.

## Link
- Repo: https://github.com/Waleid23/sorz

---

# Build Log: Artifact 5 (Sorz) — Week 2 of 5

**AI used:** Claude Code (in the terminal)

Renamed the project from SubTrack to Sorz. Sorz is a subscription tracker that splits the cost of shared plans (like family or group subscriptions) between people. Solo 5-week moonshot project, show and tell on Dec 7.

## What I did so far

1. **Week 1: planning.** Wrote PLAN.md, CLAUDE.md, and LOG.md in the Sorz repo.

2. **Scaffolded the app.** Set up Next.js with TypeScript, Tailwind, ESLint, and Prettier.

3. **Connected Supabase.** Kept the secure keys out of git.

4. **Deployed on Vercel.** The app is live.

5. **Updated the portfolio.** Renamed the Artifact 5 card to Sorz in `script.js`, updated its description and progress note, and added both the live site and repo links (the details popup now supports more than one link).

## Next steps
- Subscriptions database with row-level security
- User accounts
- Adding subscriptions

## Links
- Live site: https://sorz-eight.vercel.app
- Repo: https://github.com/Waleid23/sorz

---

# Build Log: Artifact 5 (Sorz) — Week 3 of 5

**AI used:** Claude Code (in the terminal)

## What I did this week

1. **Database with row-level security.** Set up the tables for subscriptions, shared plans, and reminders. Every table has security rules so each user can only see and change their own data. Loaded test data for two test users.

2. **User accounts.** Sign up, log in, and log out with email and password. Logged-out visitors are sent to the login page.

3. **Phone-first app layout.** Bottom navigation (Home, Subs, Calendar, Shared, Settings) designed for a phone screen first, with large tap targets and dark mode.

4. **Adding subscriptions.** A form with quick-add presets for common services (Netflix, Hulu, Crunchyroll, DashPass, Game Pass, iCloud+, Prime, Twitch, NBA League Pass, and more), monthly, yearly, or seasonal billing (for things like NBA League Pass), free trials with an end date, and an optional label so several subs of the same service (like multiple Twitch streamers) can be told apart.

5. **Managing subscriptions.** The Subs tab lists everything grouped by category with monthly subtotals. Tapping one lets you edit it, duplicate it, pause or cancel it (so it stops counting toward spending), or delete it.

6. **Testing.** 79 automated tests, including the cost math for seasonal plans and date checks such as leap years. Each feature was also tested in a phone-sized browser against the real database.

7. **Updated the portfolio.** Added week 3 to the Artifact 5 progress note in `script.js`.

## How I tested row-level security

Row-level security is the database rule that each person can only see and change their own subscriptions. I wanted proof that it actually works, so there's a test in the Sorz repo (`npm run test:rls`) that tries to break it on the real database:

1. It logs in as two test users, Person 1 and Person 2, plus a visitor who isn't logged in. It uses the same public connection the app uses, with no admin access.
2. Each user creates a throwaway test subscription.
3. As a control, it checks that Person 1 *can* see and edit their own subscription, so the test can't pass just because nothing works.
4. Then Person 2 tries to see, edit, and delete Person 1's subscription, create one in Person 1's name, and hand their own subscription over to Person 1. The logged-out visitor tries to see, create, and edit subscriptions too.
5. Every one of those attempts has to fail. Then the test deletes its test subscriptions.

**Result:** all 12 checks pass. Each user only ever sees their own subscriptions, and every attempt to touch someone else's is blocked.

To make sure the test would actually catch a problem, I also ran it with "Person 2" logged in as Person 1 (the same person, so access is allowed). The 5 cross-user checks failed, which shows the test notices when someone can reach data that isn't theirs.

## Next steps
- Dashboard with monthly and yearly totals and spending by category
- Calendar of upcoming renewals
- Free-trials section with days left

## Links
- Live site: https://sorz-eight.vercel.app
- Repo: https://github.com/Waleid23/sorz

---

# Build Log: Artifact 5 (Sorz) — Week 4 of 5

**AI used:** Claude Code (in the terminal)

## What I did this week

1. **Renewal dates that stay correct.** The app works out each subscription's real next renewal, so a date in the past never shows. Bills on the 31st go Jan 31 → Feb 28 → Mar 31 without drifting, leap years work, and seasonal plans like NBA League Pass only renew once a season.

2. **Home dashboard.** Shows what I'm spending this month and this year, a list of everything that renews in the next 7 days, and a bar chart of spending by category (Streaming, Gaming, Food Delivery, and so on).

3. **Free trials.** Free trials don't count toward the totals until they turn paid; a line shows what they'd add. A free-trials section shows how many days are left, highlights trials ending in under 3 days, and asks about trials that already ended. Each trial has "Keep it" and "I cancelled it" buttons.

4. **Calendar.** A month calendar with dots on renewal days. Tapping a day shows what renews, and arrows move between months.

5. **Testing.** 132 automated tests, including the date math (month ends, leap years, daylight saving). Every feature was also tested in a phone-sized browser, in light and dark mode, against the real database. I also added a repeatable row-level security test (see Week 3 for how it works).

6. **A problem I ran into.** Supabase pauses free projects after about a week without use, so the live site stopped loading data. I restored it from the Supabase dashboard; no data was lost.

7. **Updated the portfolio.** Added week 4 to the Artifact 5 progress note in `script.js`.

## Next steps
- Split shared plans with friends and track who has paid
- Renewal reminder emails
- Final polish and a README with screenshots

## Links
- Live site: https://sorz-eight.vercel.app
- Repo: https://github.com/Waleid23/sorz


---

# Build Log: Artifact 5 (Sorz) — Complete

**AI used:** Claude Code (in the terminal)

## What I did in week 5

1. **Shared plans.** Split a subscription evenly or by custom amounts, see "Who owes you", and mark people as paid. "Paid" lasts until the next charge, then they owe again. Totals count only my share, with a switch to see the full price.

2. **A new look.** I compared three layout drafts and picked a tile design for Home, then made every tab match it. Emojis were replaced by real brand logos (or a colored letter when there's no logo).

3. **Polish.** 404 and error pages, pop-up save messages, an accessibility check with 0 problems, and a README with screenshots.

4. **A change of plan.** I cut reminder emails and moved them to the stretch goals, because the point of the app is to check it yourself.

5. **A bug found by real testing.** Signing up with my real email, the confirmation link said it didn't work even though the account was confirmed. It now says the email is confirmed and to log in.

6. **Extras after the MVP.** The app can be installed on a phone's home screen and opens offline, and GitHub Actions checks the code on every push.

7. **Tested on my phone.** Everything works, including installing it.

8. **Updated the portfolio.** Set the Sorz card in `script.js` to Complete and replaced the progress note with the reflection.

## Links
- Live site: https://sorz-eight.vercel.app
- Repo: https://github.com/Waleid23/sorz

---

# Demo video: Artifact 5 (Sorz)

**AI used:** Claude Code (in the terminal)

- Claude Code wrote two scripts in the Sorz repository's `demo/` folder. One records a walkthrough of the live app at phone size with Playwright. The other uses ffmpeg to add captions beside the recording and checks the length with ffprobe.
- The video is 101 seconds long, with captions describing each screen.
- Added the video link to the Artifact 5 card in `script.js`.

## Links
- Video: https://github.com/Waleid23/sorz/blob/main/demo/sorz-demo.mp4
- Scripts: https://github.com/Waleid23/sorz/tree/main/demo
