# Passo

**Your personal running training app.** These steps turn Passo into an app on your iPhone 14. It opens full-screen from its own home-screen icon, keeps your data private to your login, and syncs to any device you sign in on.

| | |
|---|---|
| **Time to set up** | About 20–30 minutes, once |
| **Cost** | £0 (free tiers of Supabase and Vercel) |
| **You need** | A computer (easiest), your iPhone, an email address |
| **You'll create** | Free accounts on GitHub, Supabase and Vercel |

**What's in Passo**

- **Plans:** goal-based plans for 5K, 10K, half marathon, marathon or general fitness, built from your current fitness and goal.
- **Training:** pre-workout briefings, readiness check-ins and post-workout reviews.
- **Fuel:** fuelling and hydration guidance.
- **Your data:** history, analytics and weekly reviews, plus CSV/JSON export.

**Design:** the brand has two separate logos that never appear together: the geometric "passo" wordmark (its two s letters drawn as stepped red and silver squares) and the submark, a single stepped "s" of a red and a silver square, used as the app icon, with a bold red and silver theme on black.

---

## How the pieces fit together

```
iPhone home-screen icon  →  your Vercel web address  →  Passo app files (from GitHub)
                                                          │
                                                          └→ Supabase: your login + database
```

- **GitHub** stores the app's files.
- **Vercel** publishes those files at a web address, and redeploys automatically whenever you change them on GitHub.
- **Supabase** handles sign-in and stores your training data. Security rules mean only your login can read it.

---

## Step 1 · Create the database (Supabase)

1. Go to [supabase.com](https://supabase.com) and sign up. Signing up with GitHub is easiest.
2. Click **New project** and fill in:
   - **Name:** `passo`
   - **Database password:** click *Generate*, then save it in your password manager. You won't need it day to day.
   - **Region:** **West EU (London)**
   - **Plan:** **Free**
3. Click **Create new project** and wait 1–2 minutes while it sets up.
4. In the left sidebar, open **SQL Editor** and click **New query**.
5. Open `supabase/schema.sql` from the zip in any text editor. Copy **all** of it, paste it into the query box and press **Run**.
   - You should see **"Success. No rows returned"**.
   - Running it twice is safe.
6. Go to **Project Settings → API Keys** and copy two values into a note:
   - **Project URL.** It looks like `https://abcdefghijk.supabase.co`. It's also shown under **Connect** or **Project Settings → Data API**.
   - **Publishable key.** It starts `sb_publishable_…`.
     - If your project only shows legacy keys, use the **anon / public** key instead.
     - Supabase is retiring the old anon keys by the end of 2026, so use the publishable key if you have one.

> ⚠️ **Never** use the **secret** or **service_role** key anywhere in this app. The publishable key is designed to be public. The database's security rules are what protect your data.

**Optional: skip the confirmation email.** If you're the only person who'll use Passo, go to **Authentication → Sign In / Providers → Email** and turn off **Confirm email**.

You'll be able to sign in straight after creating your account. It also avoids Supabase's built-in email limit, which only allows a few emails an hour on the free plan.

---

## Step 2 · Put the files on GitHub

1. Unzip `passo-app.zip` on your computer.
2. On [github.com](https://github.com), sign up or sign in. Click **+ → New repository** and fill in:
   - **Repository name:** `passo`
   - Choose **Private**.
   - Click **Create repository**.
3. On the empty repository page, click **uploading an existing file**.
4. Open the unzipped `passo-app` folder, select **everything inside it** and drag it into the browser. That's the files plus the `icons`, `src`, `supabase` and `tools` folders.
   - Drag the *contents*, not the `passo-app` folder itself. `index.html` must end up at the top level of the repository.
5. Click **Commit changes**.
6. Click **Add file → Create new file**, name it **config.js**, and paste this, replacing the two placeholders with your values from Step 1. (The download only includes `config.example.js`, so future updates can never overwrite your keys.)

   ```js
   window.PASSO_CONFIG = {
     supabaseUrl: 'https://abcdefghijk.supabase.co',
     supabaseAnonKey: 'sb_publishable_xxxxxxxxxxxxxxxx'
   };
   ```

   Keep the quote marks. Click **Commit changes**.

---

## Step 3 · Publish it (Vercel)

1. Go to [vercel.com](https://vercel.com) and **Sign Up → Continue with GitHub**. Choose the **Hobby** (free) plan.
2. Click **Add New… → Project**.
3. Find your `passo` repository and click **Import**.
   - If it isn't listed, click **Adjust GitHub App Permissions** and allow access to it.
4. Fill in the settings:
   - **Framework Preset:** **Other**
   - **Root Directory:** leave it as `./`
   - **Build and Output Settings:** leave them all empty or off
5. Click **Deploy**. After about 30 seconds you'll get an address like `https://passo-abc123.vercel.app`. Copy it.

**Optional:** under **Settings → Domains** you can change the address to something tidier, like `passo-yourname.vercel.app`. Repeat Step 4 with the new address if you do.

---

## Step 4 · Tell Supabase your app's address

1. In Supabase, go to **Authentication → URL Configuration**.
2. Set **Site URL** to your Vercel address, e.g. `https://passo-abc123.vercel.app`.
3. Under **Redirect URLs**, click **Add URL** and enter your address followed by `/**`, e.g. `https://passo-abc123.vercel.app/**`.
4. Click **Save**.

This makes the sign-up confirmation and password-reset emails open your app.

---

## Step 5 · Install it on your iPhone

1. Open **Safari** (not Chrome) and go to your Vercel address.
2. Tap **Create an account**. Enter your email and a password of at least 8 characters.
3. If you left email confirmation on, open the email from Supabase and tap the link, then come back to Safari.
4. Tap the **Share** button (the square with an arrow), scroll down, tap **Add to Home Screen**, then **Add**.
5. Close Safari and open **Passo** from the new red and gold icon. **Sign in once more.**
   - The home-screen app keeps its own login, separate from Safari.
6. On the set-up screen:
   - Check your profile.
   - Pick a goal: 5K, 10K, half, marathon, or general fitness.
   - Tap **Preview plan**, then **Create my plan**.

That's it. Passo now opens full-screen from your home screen.

---

## Step 6 · Bring across data from the Claude version (optional)

If you've logged anything in the claude.ai version of Passo:

1. Open the claude.ai version. In **Settings → Export**, tap **Everything (JSON)** and save the file to your Files app.
2. In the installed app, either:
   - tap **restore it here** on the first set-up screen, or
   - go to **Settings → Your data → Restore from JSON export**.
3. Pick the file.

Your plan, check-ins, reviews, nutrition logs and any archived plans are copied across. The two versions don't sync with each other after that.

---

## Using it day to day

### Training that progresses with you

- **Training level:** shown in the plan builder. It's set automatically from your experience, weekly volume and the plans you've completed. It scales reps and recoveries and unlocks advanced formats: pyramids, over-unders, cut-downs, sets of 400s, float 400s, Kenyan hills, the Mona fartlek and 10-20-30. Set it by hand if you prefer.
- **Next plan:** each new plan rotates the sessions, so repeating a goal doesn't repeat the same workouts. Use **Update my paces**, or accept the "You're getting fitter" prompt, and every upcoming session's paces move with your fitness, including block sessions.
- **Library:** every advanced format is also under **Add a run**.

### Run analysis

Tap any run in **Activities**, or **Analysis** on today's run. You get:
- the route on a map;
- distance, moving time, pace, heart rate, climb, cadence and training load;
- how the run compared with the plan;
- pace, heart-rate and elevation charts;
- kilometre splits, laps and reps;
- time in heart-rate zones;
- aerobic decoupling;
- best efforts.

Runs synced from intervals.icu get this automatically, and older synced runs are filled in a few at a time each time you open the app. For runs uploaded as files before this update, upload the same FIT, TCX or GPX again: Passo spots the match and adds the map and analysis to the existing run, keeping your ratings.

### Finding your way around

The bar at the bottom has five tabs: **Today** (your session, today's run, readiness and this week), **Plan**, **Activities** (your run history), **Progress** (training load, race predictor and personal bests) and **You** (profile, fuel, shoes, watch and sync, settings). The **Ask** button floats above the bar.

- **First open:** one set-up form: goal, recent race time, target, weekly km, longest recent run and plan options. Your 5K/10K PB, weekly km and runs per week are saved from it, so you're not asked twice. **Settings → Athlete** only holds PBs, threshold pace, weight and weekly km.
- **Before a run:** tap **Today**, read the briefing and do the check-in. It's five 1–5 ratings, where 5 is always the best-recovered end.
- **After a run:** record the review. The hydration tracker is optional.
- **Fuel:** shows today's carbohydrate range, what to eat before and after, and hydration.
- **New goal:** go to **Plan → Build a new plan**, or tap **Build your next plan** on the dashboard when a plan finishes. The old plan is archived and your history stays.
- **Upload a run from your watch:**
  - **During a review:** tap **Choose a FIT, TCX or GPX file**. Distance, time, pace, heart rate and interval splits fill in for you.
  - **Several runs at once:** use **Settings → Import workouts**.
- **Training load:** **Progress → Training load** shows fitness (CTL), fatigue (ATL), form (TSB) and daily training stress (TSS), like TrainingPeaks' Performance Management Chart. For more accurate scores, set your threshold pace in **Settings**.
- **Keeping it simple:** Today shows the workout itself. Tap any **More about this session** row (why, how it should feel, coaching notes, easier option, fuelling, COROS steps) when you want the detail.
- **Events:** **Plan → Add an event** for parkruns, club sessions, social runs and races (A, B or C priority). Weekly events repeat. Passo shows what it would change (swap that day's run, ease a hard session too close to it, taper before an A or B race) and nothing changes until you choose **Add and adjust my plan** or **Just add the event**. Removing an event undoes its changes.
- **Settings:** the gear at the top right opens a menu that jumps straight to each settings section (profile, plan, your plans, nutrition, sync, import, export, your data) and switches light/dark mode. The bottom bar now has six tabs.
- **Light or dark mode:** the switch at the top right. Your choice is remembered on that device.
- **After a session:** when you save a review you get a short well-done message and three faces (didn't enjoy it, OK, loved it). Choosing "didn't enjoy it" offers to make the upcoming sessions of that type easier (fewer reps and longer recoveries, a steady run instead of a tempo, a shorter all-easy long run, or one set fewer in the gym), and Passo avoids that session type when it builds your next plan.
- **Weekly pace check:** on the Plan screen, under the current week. It compares your easy-run speed against heart rate now versus a few weeks ago (faster for the same heart rate suggests fitness is improving), how your recent hard sessions went against their targets and effort, and your recent check-ins. It suggests speeding up, keeping or easing off, and you choose: faster 1–2%, keep, or slower 1–3% for every upcoming paced run.
- **Add a run:** tiles on Today (and on rest days and in no-plan mode), the **Add a run** button on each Plan week, and **Swap for another workout** on any session. Pick a type (easy, long, tempo, intervals, hills, fartlek, progression, strength, parkrun/race), filter by where (road, track, treadmill, trail, hills) and time available, choose easier/standard/harder, tweak reps, recovery, distance or warm-up, then **Add** to a date or **Swap** with the planned session (restorable). Paces come from your zones, workouts shrink to fit the time you pick, and Passo warns about three hard sessions in four days or a run more than 10% beyond your recent longest. With no plan, adding runs creates a "Free running" plan you can see on the Plan screen.
- **Protected deletes:** deleting all training data, deleting your account and deleting an archived plan need your password (or typing DELETE in the Claude version) and then a final “Are you sure?”.
- **Your plans (Settings):** **End this plan** archives it and leaves you with no schedule (you can still log runs, check in and see stats). Archived plans can be **restored** (start again from next Monday, or keep the original dates) or **deleted**. Logged sessions always stay in Activities.
- **Sessions you enjoy (plan builder):** tick hills, fartlek, track-style intervals and/or tempo. About every other hard session becomes one of those; the rest still rotate in for variety.
- **Training load time span:** 6 weeks, 3 months, 6 months or all time, on both the Today and Progress charts. Remembered on that device.
- **Language:** English (UK) is the default. Switch to **Italiano** from the gear menu or **Settings → Athlete → Language** (saved to your profile, so it follows you to other devices). Workout descriptions and coaching notes are translated too; a few rarer messages may still appear in English.
- **Move sessions:** on the Plan screen, drag a session by its handle (the small red-and-white squares) onto another day in the same week. Logged sessions stay put; Passo warns if two hard days end up back to back, and **Restore original** on the session puts it back.
- **After a session:** rate it with Bauhaus-style thumbs down / level / thumbs up.
- **Treadmill button:** every run (Today and each session's detail) has a **Treadmill** button. It shows each step as a treadmill speed (km/h or mph; switch in the panel or in Settings → Athlete) with 1% incline to match outdoor effort (Jones & Doust, 1996), walking speeds for run/walk breaks, and incline guidance for hill sessions.
- **Progression runs** are now true progressions: equal blocks, each quicker, from the fast end of easy pace to between steady and threshold (e.g. 4:33 → 4:21 → 4:10 → 3:58/km). Fartlek reps and float recoveries have target paces; recovery jogs are slower than easy pace. Older sessions in your plan are upgraded automatically.
- **Warm-ups:** every session has a **Warm-up** row under *More about this session*: a timed routine with each drill and a one-line cue. Easy and long runs get a 5-minute version, hard sessions and races a full one, half marathons and longer a light pre-race version, gym days an activation routine.
- **Race plan:** on race day (and in the race's session detail) you'll see a **Race plan** card. Set or change the target time and choose **Even pace**, **Negative split** or **Careful start** (ultras: **Steady effort**). It shows the finish, average pace, halfway time, a split table (every km up to a half, every 5 km for longer races, laps for track) and a race-morning timeline.
- **Ill, injured or away:** **Plan → Ill, injured or away** (or **Time off → Add** at the bottom of Plan). Pick the reason and dates:
  - **Ill:** a head cold allows optional short easy runs; chest symptoms, fever or a stomach bug mean rest.
  - **Injured** or **Holiday, no running:** rest for the whole break.
  - **Holiday, still running:** easy runs only, with long runs shortened.
  - **Busy:** keeps the long run, the key hard session and one strength session.
  - Afterwards Passo adds a **return period** (hard sessions become easy, long runs shorter, jumping last), sized to how long you were off, and says how the break affects your race. For a week or more off you can also **push the plan back**, which adds an easier week and moves later weeks (and the race) back. Removing the time off undoes the session changes. Breaks show as shaded bands on the training load chart.
- **Easier or harder:** **Plan → Make this week easier / Make it harder** scales the rest of the week's runs and reps. Any session can still be restored to its original.
- **New race time:** **Settings → Update my paces** recalculates paces for every upcoming session from a new race or time trial.
- **Back-ups:** the free Supabase plan doesn't include automatic backups. Every few weeks, do **Settings → Export → Everything (JSON)** and keep the file somewhere safe.

---

## Getting runs in from COROS and Strava

Passo reads workout files on your phone or computer. Nothing is sent anywhere except your own database.

| Where from | How to get the file | What Passo reads |
|---|---|---|
| **COROS, one run** | COROS Training Hub website → open the activity → export as **.fit** (or .tcx) | Distance, time, pace, heart rate, cadence, climb and laps. Laps fill your interval splits. |
| **COROS, everything** | On a computer: COROS Training Hub → **Activity List** → **Export Data** → choose .FIT and enter your email. Upload the emailed **.zip** as it is | Every run in the export. Passo opens the zip itself (also .gz files) |
| **Garmin, everything** | garmin.com/account/datamanagement → **Export Your Data** → **Request Data Export**. Upload the emailed zip as it is | Every activity: Passo looks inside the zips within the export |
| **Garmin, one run** | Garmin Connect website → activity → ⚙ → **Export Original**, upload the zip | Distance, time, HR, laps |
| **TrainingPeaks** | Settings → **Export Data** → **Workout Files** (up to 12 months at a time), upload the zip | Every workout file in that range |
| **Strava, one run** | strava.com → open the activity → **⋯ → Export Original** (the watch's FIT file) or **Export GPX** | Same as above (GPX has no laps) |
| **Strava, everything** | strava.com → **Settings → My Account → Download or Delete Your Account → Request your archive**. Unzip the email download and use **activities.csv** | Date, distance, moving time and heart rate for every run. Rides, swims and other activities are skipped. |

**Where to upload:**

- **One run:** **Today** or **Activities → Edit** → **Choose a FIT, TCX or GPX file**, then add your ratings and reflection.
- **Many runs:** **Settings → Import workouts → Choose files**. You can pick several files, or Strava's activities.csv.
  - Choose the date to import from.
  - Duplicates are skipped.
  - Runs on a planned day are linked to that session and marked **Needs review** in Activities.

**Tip:** in the COROS app's settings, connect Strava (under third-party apps). Every run then lands in Strava automatically.

**Automatic sync, no files (recommended):** see the next section.

---

## Automatic sync from COROS (via intervals.icu)

COROS sends each run to **intervals.icu** (a free training site), and Passo picks it up whenever you open the app. No server code, no developer accounts.

1. **Create a free account** at [intervals.icu](https://intervals.icu).
2. **Connect COROS:** in intervals.icu, **Settings → Connections → COROS → Connect**, and sign in to COROS. To pull in older runs, use **Download older activities** on the same screen.
   - Use the **COROS** connection, not Strava. Strava doesn't let intervals.icu pass Strava-sourced runs to other apps, so they arrive empty. You can keep Strava connected to COROS for its own feed.
3. **Copy your API key:** intervals.icu → **Settings** → scroll to **Developer Settings** → **API key** (generate one if there isn't one). Your athlete ID (like `i123456`) is there too; it's optional.
4. **In Passo:** **Settings → Automatic sync**, paste the key, choose the date to import from, and tap **Connect and sync**.

After that:

- Passo checks for new activities each time you open it (at most every 30 minutes). **Sync now** forces a check.
- Runs on a planned day are linked to that session, with laps used as interval splits, and marked **Needs review** in Activities so you can add ratings.
- Gym activities (Weight training / Workout) mark that day's strength or plyometrics session as done.
- Duplicates of runs you've already uploaded as files are skipped.
- Each new run's **GPS route** and **best efforts** (400 m to 50K) are read from intervals.icu. Today's run shows on the **Today** screen with its route, and a pop-up asks for your post-run review the first time a new run arrives.
- **Personal bests** (Progress, under Training load) can be viewed for all time, the last 12 months or any year. Runs synced before this update can be scanned with **Find PBs in my synced runs**.

### Sending sessions to your COROS watch

Passo can put your next two weeks of runs on your intervals.icu calendar as structured workouts, and intervals.icu passes them on to COROS.

1. In intervals.icu: **Settings → Connections → COROS**, and turn on uploading planned workouts.
2. In Passo: **Settings → Automatic sync → Send sessions to my watch**. Tap **Send now**, or tick **Keep my watch up to date automatically** so changes to your plan are re-sent.
3. Sync your watch in the COROS app. The runs appear under Workouts on their day.

Moved or deleted sessions are updated or removed in intervals.icu as well. If a run is in the intervals.icu calendar but doesn't reach COROS, open it in intervals.icu and save it once to force the upload.

**About the key:** it's stored in your own Passo database row, which only you can read. It gives access to your intervals.icu account, so don't share screenshots of it. To revoke it, tap **Disconnect** and regenerate the key in intervals.icu.

**Why not Strava directly?** Since 2026 Strava requires a paid subscription to create an API app, limits new apps to one athlete until reviewed, and its terms limit storing its data for more than 7 days. intervals.icu avoids all of that for COROS users.

**Not working?** "didn't accept the API key": copy it again with no spaces. "Couldn't find that athlete ID": leave the ID blank. Runs arriving with no data: they came via Strava; connect COROS in intervals.icu instead.

---

## The Ask Passo assistant (optional, free)

The **Ask** button opens a chat where people can ask about their plan or the app, or ask for a new session. Any change it suggests (add, build, move or skip a session, make a week easier, update paces) appears as a card with an **Apply** button, and nothing changes until they tap it.

It runs through a small Supabase function, so the AI key never sits in the app or on GitHub. By default it uses **Groq's free plan**:
- **No card or charges:** Groq's free plan needs no card. Without billing details there is nothing to charge, so the worst case is a polite "busy, try later" message.
- **Hard caps:** Passo limits each person to **15 messages a day** and the whole app to **60 messages a day**. Both are enforced in your database and reset at midnight (UK time). Both are adjustable (step 4).
- **Why those numbers:** as of October 2026 the free plan allows each model about 1,000 requests and 200,000 tokens a day, and a Passo message uses roughly 3,000–5,000 tokens. The token allowance is what really limits you: about 40–60 messages a day per model. Passo falls back to a second model if the first is busy, so 60 a day stays within the free allowance. Groq can change its limits, so check **console.groq.com → Settings → Limits** now and then and lower `AI_GLOBAL_DAILY_LIMIT` if needed.
- **Privacy:** Groq doesn't keep request data by default. You can also switch on Zero Data Retention under **Data Controls** in the Groq console.

**Setup (about 10 minutes, nothing needed in Vercel or GitHub):**
1. **Get a free key:** sign up at [console.groq.com](https://console.groq.com) with email or Google. Go to **API Keys → Create API Key** and copy it. Don't add billing details.
2. **Create the usage table:** Supabase → **SQL Editor** → paste in `supabase/ai.sql` → **Run**.
3. **Deploy the function:** Supabase → **Edge Functions → Deploy a new function → Via editor**. Name it exactly `coach-chat`, replace the sample code with all of `supabase/functions/coach-chat/index.ts`, and leave **Verify JWT** on. Then **Deploy**.
4. **Add the key:** Supabase → **Edge Functions → Secrets → Add new secret**: name `AI_API_KEY`, value is your Groq key.
   - Optional: `AI_USER_DAILY_LIMIT` (default 15).
   - Optional: `AI_GLOBAL_DAILY_LIMIT` (default 60).
5. Open Passo, tap **Ask** and send a message.

To see today's usage, run `select * from public.ai_usage where day = (now() at time zone 'Europe/London')::date;` in the SQL Editor.

**Using Google Gemini instead:** Gemini's free tier is also free, but Google may use free-tier prompts to improve its products, which matters when messages include training and health data. If you still prefer it:
- add the secret `AI_PROVIDER` = `gemini`;
- set `AI_API_KEY` to a key from aistudio.google.com;
- check the current model names and limits in Google AI Studio, and set `AI_MODEL` if needed.

Conversations are stored only on the person's device. Each message sends a short summary of their plan, recent runs and readiness to the AI service to write the reply.

## Maps

Run maps and share cards use **OpenStreetMap**, which is free with attribution. Passo shows the credit on every map. OpenStreetMap's tile servers are meant for light use, which suits a personal app or a small group.

If more people use Passo, or you want map styles that match dark and light mode:
- get a free CARTO basemaps key at [carto.com/basemaps/apikey](https://carto.com/basemaps/apikey) (free up to 5 million tile requests a month for non-commercial use);
- put it in `config.js` as `mapKey: 'your-key'`.

## Server sync (optional)

Without this, runs sync when someone opens Passo. With it, Supabase checks intervals.icu every 15 minutes, so runs, routes, PBs and watch data are already there when the app opens.

1. **Install the Supabase CLI** on a computer ([instructions](https://supabase.com/docs/guides/cli)). Then, in this folder:
   ```
   npx supabase login
   npx supabase functions deploy icu-sync --no-verify-jwt --project-ref YOUR-PROJECT-REF
   ```
   Your project ref is the code in your Supabase URL, e.g. `abcd1234` in `abcd1234.supabase.co`.
2. **Set a secret:** Supabase → **Edge Functions → Secrets** → add `CRON_SECRET` set to a long random password you make up.
3. **Schedule it:** open `supabase/schedule.sql`, replace `YOUR-PROJECT-REF` and `YOUR-CRON-SECRET`, then run it in **SQL Editor**.

The function only reads each person's own intervals.icu key from their sync record and writes to their own rows. To stop it, run `select cron.unschedule('passo-icu-sync');`.

## Tests

Every push to GitHub runs the tests automatically (see the **Actions** tab; a green tick means they passed).

The tests:
- open the app in a headless browser with fake data, including generated FIT, TCX and GPX files;
- check every screen renders without errors;
- check the main flows: plan building at every level, check-ins, reviews, moving sessions, sync, run analysis, maps, the race predictor, file uploads, workout export, sharing and the assistant;
- unit-test the server sync.

To run them yourself: `npm install`, `npx playwright install chromium`, `npm test`.

If something goes wrong for a user, **Settings → About Passo → Diagnostics** shows recent error messages they can copy and send you. These contain no training data.

## Going further: native apps and official watch connections

These need accounts and approvals only you can set up:

- **App Store and Google Play:** wrap this same code with [Capacitor](https://capacitorjs.com).
  - That adds Apple Health and Health Connect access, background sync and proper notifications.
  - iOS needs a Mac with Xcode and an Apple Developer account. Android needs Android Studio and a Google Play developer account.
- **Official watch data:** apply to the Garmin Connect Developer Program, COROS's API partner programme and Polar AccessLink.
  - Once approved, runs can arrive directly instead of through intervals.icu.
  - The server sync above is where that code would live.

---

## Letting other people use Passo

**Yes.** Anyone with your Vercel address can tap **Create an account** and get their own private Passo: their own plan, logs and settings. Row-level security means nobody can see anyone else's data, including you.

Things to know before you share it:

- **Email confirmation:** Supabase's built-in email only sends a few messages an hour on the free plan.
  - For a handful of friends, turning off **Confirm email** is simplest (Step 1).
  - For more people, add your own email service under **Authentication → Emails → SMTP settings**.
- **To stop strangers signing up:** turn off **Allow new users to sign up** under **Authentication → Sign In / Providers**. You can then add people yourself under **Authentication → Users → Add user → Send invitation**.
- **Free-plan limits:** Supabase's free plan comfortably covers a club-sized group. Vercel's Hobby plan is for **personal, non-commercial** use, so charging people or running it as a business needs Vercel Pro.
- **Each person sets up their own plan:** new users start with blank details and build a plan from their own times.
- **Their data is theirs:** each person can export or delete their account from **Settings**.
- **You can see who has an account:** your Supabase dashboard lists every account. As the project owner you can technically see the database. If friends use it, it's fair to tell them so.

---

## Updating the app later

When you get a new `passo-app.zip`:

1. In GitHub, open your `passo` repository and click **Add file → Upload files**.
2. Drag in all the new files and folders. The download doesn't include `config.js`, so your keys are never overwritten. Commit.
3. Vercel redeploys automatically within a minute.
4. On your iPhone, close Passo fully (swipe it away) and reopen it, twice if needed, to pick up the new version.
   - If the **icon** changed, delete the home-screen icon and add it again from Safari. iOS keeps old icons until you do.

If `supabase/schema.sql` ever changes, run it again in the SQL Editor. It's safe to re-run and keeps your data.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| "Passo isn't connected to a database yet" | `config.js` still has the placeholders. Edit it on GitHub (Step 2.6). |
| "Email or password is incorrect" straight after signing up | Confirm your email first, or turn off **Confirm email** (Step 1). |
| No confirmation email arrives | Check spam. The free email limit is a few an hour, so wait or turn off **Confirm email**. |
| Email link opens a blank page or "localhost" | The Site URL or Redirect URL is wrong (Step 4). |
| "Couldn't reach your training data" | Your Supabase project may be **paused** after a week without use. Open supabase.com and click **Restore project**. Nothing is lost. |
| Vercel shows a 404 | `index.html` isn't at the top of the repository. Re-upload the folder's *contents* (Step 2.4). |
| The app looks old after an update | Fully close and reopen it. On a computer, refresh the page. |
| You're offline | You can read your plan, briefings and fuelling guidance. New entries won't save until you reconnect, and the app tells you so. |

---

## Costs

| Item | Cost |
|---|---|
| Supabase Free plan | £0. Includes 500 MB of database (years of training logs). Projects **pause after 7 days without activity**; restore them in one click with nothing lost. |
| Vercel Hobby plan | £0 for personal, non-commercial use. |
| Custom domain (optional) | About £10 a year. |
| Ask Passo assistant (Groq free plan) | £0. No card, so nothing can be charged; Passo caps use at 15 messages per person and 60 for the whole app each day. |
| Maps (OpenStreetMap) | £0, with the credit shown on every map. An optional CARTO key is also free. |
| intervals.icu | £0 (optional supporter subscription). |
| Apple App Store | Not needed. |

Supabase Pro ($25 a month) removes pausing and adds daily backups. You don't need it for one person.

---

## Privacy and security

- **Your rows only:** row-level security means each signed-in account can only read and change its own rows.
- **No writing into other accounts:** a database rule stops anyone writing into another person's data path.
- **Nothing without a login:** the public key alone can't read anything.
- **Keys:** only the public URL and the publishable key are in the app. Never put the secret or service_role key in it.
- **Delete everything:** **Settings → Delete my account** removes your login and all your data permanently. Export first if you want a copy.

---

## What's in the folder

```
index.html             app shell (built)
app.js                 app logic (built)
config.js              your Supabase URL + publishable key (edit this)
sw.js                  offline cache
manifest.webmanifest   home-screen name, colours and icons
vercel.json            caching and security headers
icons/                 app icons and logo-mark.svg
supabase/schema.sql    database table, security rules, views
src/app-source.html    the app's interface and training logic
src/backend.js         Supabase login and data layer
tools/build.py         rebuilds index.html and app.js from src/
```

**For tinkerers:**

- **After changing anything in `src/`:** run `python3 tools/build.py src/app-source.html`, then commit the rebuilt `index.html` and `app.js`.
- **To test on a computer:** run `python3 -m http.server 8080` in the folder, open `http://localhost:8080`, and add `http://localhost:8080/**` to Supabase's redirect URLs.
- **To query your data in Supabase's SQL editor:** use the views `v_reviews`, `v_checkins` and `v_sessions`.

---

## The Claude version

Passo was first built on claude.ai: <https://claude.ai/artifact/PT17BDJ1A1sVum5Fbevy5n>. It has the same features and design, and there's a link in the installed app under **Settings → Claude version**.

The differences:

- **Where data lives:** the Claude version keeps it in your claude.ai account; this version keeps it in your Supabase database.
- **How you open it:** the Claude version opens inside claude.ai; this one installs on your home screen.

---

## What's done and what's for later

**Working now**

- **Plan builder:**
  - **Goals:** 800m, 1500m or mile (track), 5K, 10K, half marathon, marathon, ultra (50K, 50 miles, 100K) or general fitness.
  - **Track plans:** hills and fartlek, then aerobic power and 400m reps, then race-pace and speed reps with long recoveries. Each rep shows its target time.
  - **Ultra plans:** hills and threshold, then steady endurance runs and climbing reps, with back-to-back weekends (an easy run the day before the long run) and race-day fuelling notes.
  - **What you enter:** recent time, optional target, 4–24 weeks or a race date, current weekly km, 3–6 runs, 0–2 gym sessions and your long-run day.
  - **What it builds:** base, build, race-specific and taper phases, with lighter weeks and paces from your recent time.
  - **Longest recent run:** the builder asks for your longest run in the last 30 days (pre-filled from your logs). Week 1's long run starts at no more than 10% above it.
  - **10% single-run cap:** no planned easy or long run is more than 10% longer than your longest run in the previous 30 days, logged or planned (based on Frandsen et al., 2025, BJSM). Shortened runs say so in their coaching notes. You can override it: tick **Let runs increase by more than 10% (not recommended)** in the builder, tap **Run the full distance anyway** on a shortened session, or confirm the warning when you edit a run beyond the limit. Each override explains the risk first. The same check runs when you **Make it harder**, and adding an event that's well beyond your recent longest run shows a heads-up.
  - **Repeating a goal:** each plan you build starts a different rotation of hard sessions (four or five options per phase, e.g. 800s, 1 km reps, cruise intervals, 400s and 1200s in a 10K build phase), alternates the second weekly session (tempo, 5-minute threshold reps, steady run) and rotates long-run formats (easy, steady finish, hilly route). Paces come from your latest time, so repeats are also faster.
  - **Return to running:** a 6, 8 or 10-week run/walk plan (3–4 runs a week, optional light strength). It starts from how long you've been off (1–3 months: 3 × 8 min; 3–6 months: 6 × 3 min; 6+ months or new: 8 × 1 min, each with walk breaks), steps up about once a week with a repeat week every fourth week, and finishes with a relaxed 5 km or 30 minutes when you get there. Then build a race plan.
  - **Long runs reach race distance:** 5K plans build towards about 10 km, 10K towards about 13 km, half towards about 19 km and marathon towards about 32 km (less for newer runners or Conservative, more for Ambitious), limited to about 45% of the week's km, the step size and the 10% rule. If that isn't reachable safely, the preview says so.
  - **Plan approach:** Conservative (about 3% a week, lighter week every 3rd week, one hard session, fewer reps), Balanced (about 6% a week, every 4th week) or Ambitious (about 8% a week, higher peak, more reps). Running experience also limits how fast the long run grows.
  - **Safeguards:** you preview the plan before saving it, and the previous plan is archived.
- **Plan:** colour-coded by load and session type. You can edit, move, swap, repeat or restore any session, mark it as rest, or replace it with an easy run, and every change is recorded in a history.
- **Briefings and check-ins:**
  - Briefings with split targets, COROS-ready steps, and fuelling and hydration that scale to the session and race distance.
  - Five-scale readiness check-in with a green, amber or red result.
- **Reviews and fuelling:**
  - Post-workout reviews with splits, gym and plyometric logs, and an optional sweat-loss estimate.
  - The Fuel page with day levels, g/kg targets, swappable meal plans and an optional log.
- **Activities, progress and data:**
  - Activities, progress charts and weekly reviews; suggested changes always need your approval.
  - CSV and JSON export, JSON restore.
- **Workout uploads:** FIT, TCX and GPX files from COROS, Strava or most watches, plus Strava's activities.csv, with lap-based interval splits and duplicate checks.
- **Warm-up routines** for every session, and a **race plan** with splits and a race-morning timeline.
- **Time off** for illness, injury, holidays and busy weeks, with a return-to-running period.
- **Events:** parkruns, club sessions, social runs and A/B/C races, one-off or weekly, with plan changes you approve.
- **Automatic sync** from COROS through intervals.icu.
- **Make this week easier/harder** and **Update my paces**.
- **Training load:** TSS per session, fitness (CTL), fatigue (ATL), form (TSB) and ramp rate.
  - Email login, password reset and account deletion.

**Planned for a later version**

- **Reminders:** push notifications (needs a small server function).
- **Direct Strava sync** (Strava's 2026 API rules make intervals.icu the better route for now).
- **Direct COROS sync:** COROS doesn't offer a public workout API for personal apps. Use the copyable steps instead.
- **Saving offline:** queuing entries made offline and sending them when you reconnect.
