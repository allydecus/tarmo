# Tarmo by Passo

Cycling training app built from the same codebase as Passo: Passo's source plus a cycling layer.
Riders sign in with the same account as Passo; Tarmo keeps its own data (paths under `tarmo/users/<uid>`).

## Deploy
1. Create a new GitHub repo and upload everything in this zip.
2. Add `config.js` yourself (copy `config.example.js`) with the same Supabase URL and publishable key as Passo. Never commit it.
3. Import the repo into Vercel as a new project.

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
