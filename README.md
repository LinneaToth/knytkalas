# Knytkalas

**A fullstack potluck planning app** Live at **[www.knytkalas.net](https://www.knytkalas.net)**

_Knytkalas_ is Swedish for "potluck": a gathering where every guest brings dishes and/or drinks to share. The app replaces messy group chats, where dates, attendance and contributions get lost among memes, with one place to plan the party. It keeps track of who is coming, who brings what and which allergens each contribution contains.

This is my solo examination project from 2026 in the higher vocational education programme [Frontendutvecklare React](https://www.boras.se/frontendreactdistans) at Yrkeshögskolan Borås.

<!-- TODO: add screenshots here -->

## Features

- **Sign in with Google**
- **Onboarding** where user registers their name and dietary restrictions
- **Events**: create, edit, cancel and re-publish. Past and cancelled events are locked
- **Invite links**: the host generates personal invite links to share with guests
- **RSVP**: guests accept or decline, and can bring extra guests of their own (their young kids, for instance)
- **Guest list** with an attendance counter. All guests' dietary restrictions are shown
- **Contributions** tagged with allergens. Contributions that conflict with your own restrictions are flagged for you
- **Sorting**: Contributions can be sorted by guest or by category
- **Profile page** and **account deletion with anonymization** (personal data is overwritten, hosted events are cancelled)
- **Privacy policy and terms of service** to facilitate for Google's requirements upon publishing the app for anyone to sign up

## Tech stack

| Area           | Tools                                                    |
| -------------- | -------------------------------------------------------- |
| Framework      | Next.js 16 (App Router), React 19                        |
| Language       | TypeScript (strict mode)                                 |
| Database & ORM | PostgreSQL (local in dev, Neon in production), Prisma 7  |
| Authentication | Better Auth with Google as the provider                  |
| Styling        | Tailwind CSS 4, Lucide icons, Prettier (Tailwind plugin) |
| Hosting        | Vercel, with DNS by Cloudflare                           |

## Architecture

The app follows the **Data Access Layer (DAL)** pattern recommended in the Next.js docs. The code is organized by feature, not by file type.

```
app/              Routes (App Router): pages, layouts, error and not-found views
features/<name>/  Feature code: components/, services/ and utils/
                  (account, auth, contributions, events, guests, invites etc)
data/dal/         Data Access Layer: Prisma queries, returns DTOs, marked "server-only"
data/auth/        Better Auth config
ui/components/    Shared UI building blocks (containers, buttons, ...)
utils/            Small shared helpers
prisma/           Schema and migrations
proxy.ts          Optimistic session check and route-based redirects
```

## Known limitations

- **No automated tests.** Testing has been manual, along with user tests among friends and family.
- **Rudimentary input validation.** A schema-based validation (e.g. Zod) is planned, post examination
- **Google is the only sign-in option.** More will be added. Later.
- **Time zones** are stored as UTC but displayed only for CET (Europe/Stockholm). You guessed it. Later.
- **Sessions don't carry over** to in-app browsers. An invite link opened in Messenger's browser, for example, requires signing in again. This has been confusing for some users.
- Link previews are ugly.
- The app does not cover every dietary need, allergy or religious/ethical restriction.

## Future development

- Add friends in the app and invite them directly, without sharing links
- Tests, perhaps with Vitest
- Schema-based validation with Zod
- Logging service
- Editing profile data. Option for avatars/profile images
- Support for all time zones
- Metadata and branded link previews for events and invites
- Contributions counter on the contributions section in the event page for quick overview

## Documentation

- **[Logbook](progress/progress.md)**: progress and decisions, session by session
- The project report and presentation are submitted separately as part of the course.

## Credits

Design, illustrations and code by Linnéa Toth. The clay figures are based on my own hand-drawn sketches, rendered in 3D with Gemini and then edited in Affinity. AI (Claude Code, Gemini) was used as primarily as a tutor, sounding board and for debugging, with some experimental limited code generation, as described in the report.
