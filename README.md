# TutorHub

TutorHub is a mobile app that lets students find, book and check in to peer tutoring sessions on campus.

## Run the app

1. Install the packages with `npm install`.
2. Create a free [Supabase](https://supabase.com) project and run `supabase/schema.sql` in its SQL editor.
3. Copy `.env.example` to `.env`, then fill in your project URL and publishable key.
4. Start the app with `npx expo start`.

The app uses React Navigation.

## Run the tests

```bash
npm test
npx tsc --noEmit
```

## Schedule conflict check

Before a booking is saved, the app compares the session with the ones the student already booked. Two sessions conflict when they are on the same day and each one starts before the other ends. Sessions that only touch, such as 13:00–14:30 and 14:30–16:00, do not conflict.

The rule is a pure function, `hasConflict` in `src/utils/hasConflict.ts`. When there is a conflict, the booking form names the other session and its time, and the button changes to **Book anyway**. The Sessions list marks sessions that overlap a booking with a **Conflict** label.

## My enhancement: Nearest first

**Nearest first** sorts the sessions by how far each room is from the student, and shows that distance on every card. It helps a student with little time between classes pick a session close by. It reuses `distanceM`, the same function that the check-in uses.

## Debugging story: the APK closed on launch

1. **Reproduce.** The installed preview APK closed as soon as it opened, every time. The same code worked in Expo Go.
2. **Locate.** Only the build was affected, so the difference had to be in its settings. `eas env:list --environment preview` showed that both Supabase variables still held placeholder text, such as `YOUR_URL`.
3. **Explain.** Git ignores `.env`, so EAS Build never receives it and uses its own environment variables instead. The Supabase client throws an error when its URL is not valid. It is created while the app starts, before any screen can show a message, so the app closed.
4. **Fix.** I set the real values with `eas env:set` and built the APK again.
