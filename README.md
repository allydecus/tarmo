# Tarmo by Passo

Cycling training app built from the same codebase as Passo: Passo's source plus a cycling layer.
Riders sign in with the same account as Passo; Tarmo keeps its own data (paths under `data/users/<uid>/tarmo`).

## Deploy
1. Create a new GitHub repository (for example `tarmo`) and upload everything in this zip.
2. In the repository, use **Add file → Create new file**, name it `config.js` and paste in the same Supabase URL and publishable key as Passo (copy the layout from `config.example.js`). The zip never includes `config.js`, so updates can't overwrite it. Never put the secret or service_role key in it.
3. In Vercel, **Add New → Project**, import the repository and deploy. No build settings are needed.
4. In Supabase → Authentication → URL Configuration, leave the Site URL as Passo's and add Tarmo's address followed by `/**` under Redirect URLs.
5. If you use a CARTO map key, add Tarmo's address to its allowed domains.
6. On the iPhone, open the Tarmo address in Safari, sign in with your Passo account, then Share → Add to Home Screen.

## What's in v1
- Loading screen: Tarmo, with "by Passo" underneath in Passo's font
- Set-up: kit (power meter, heart-rate strap, GPS device), FTP, threshold heart rate, weight
- Plan builder: goal, event date or plan length, hours a week, riding days, long-ride day, level, strength sessions
- 100-ride library with power, heart-rate and effort targets (Coggan zones, everyday 1–10 effort)
- Ride page, plan week, easier/harder week, sending rides to a GPS device through intervals.icu
- Ride import from intervals.icu: reps, best power, time in zones and heart-rate drift
- Ride review with a rep-by-rep chart and coach's notes (power, heart rate, feel, next time)
- Progress: fitness, fatigue and freshness from ride load; hours; best power by duration; easy and hard riding

## Not in v1
- The in-app coach (Ask) is switched off until it has a cycling version
- Events (club rides, races) other than the plan's own event
