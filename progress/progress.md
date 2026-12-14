# Log book - Graduation project @ YHB

## [2026-06-15] Course start

Start of course with introduction and instructions received. Subject got clearance: Potluck-fullstack-app with Next.js!

## [2026-06-16] Setup

Scaffolding done. Dev & "admin" setup with repo, tech stack, documents, GitHub Project and other things up and running. Documenting my decisions in my final report as I go, to save time further down the road.

I am looking forward to explore the possibilities with GitHub Projects time charts. So far I have only managed to add a specific date, but I suspect I will be able to add longer time spans, which will be really helpful for visualization. I added my first items to the wrong repository by accident, but since they won't require branching I don't think that will be an issue.

Installed Next.js with the recommended defaults. It comes with the necessary dependencies out of the box, very convenient.

[Next.JS docs - Resource on fetching data with an ORM or db](https://nextjs.org/docs/app/getting-started/fetching-data#with-an-orm-or-database)

Next docs recommend a data access layer. It should only run on the server, perform authorization checks and return DTO's (Data Transfer Objects). I added a data security item to the backlog column, to be adressed when I get there. For now, I will add a data folder to the file structure, where communication with the database will take place.

[Prisma Installation and setup](https://www.prisma.io/docs/guides/frameworks/nextjs)

Installed the required dependencies for prisma (types, client & adapter), and finally Prisma itself.
By initializing Prisma, it creates its own scaffolding with necessary folders and files.

Installed the Prisma extension to VS Code, to add syntax highlighting, formatting, auto-completion, jump-to-definition and linting for .prisma files; which it didn't recognize before.

I "accidentally" went too deep on the database side of things, and began plotting the models. I took note of some Prisma-syntax, where @ signals an attribute and @id indicates the primary key. Through the relation syntax, connections between models is described.@relation("nameIfSeveralRelations", fields: \[nameOftheFieldInThisTable\], references: \[nameOfTheFieldInForeignTable\]).

One thing that is a bit counter intuitive is that Prisma needs a receiving relationship on the table that is references. I have to add an array that lists the incoming references, which in my head collides with the first normal form. As does the enum I added with dietary issues. It can be motivated by the fact that it is scoped to the issues I added to the enum definition, and is not cross referenced to a table with it's own data.

Seems like the last dependency I can currently see that I will need in the future is something for authentication. [NextAuth.js](https://next-auth.js.org/getting-started/introduction) offers a lot of built-in functionality. What I currently care about is that it will play well with Next, and allow me to use google for authentication. I installed it and initialized it using [this tutorial](https://next-auth.js.org/configuration/initialization#route-handlers-app). And I discover that this is the old version and that there is a [newer version](https://better-auth.com/) in town. Redid the installation and setup, based on the [Better-Auth documentation](https://better-auth.com/docs/installation).

During the afternoon, I spent some time in Figma.

| Color scheme                                                                                                                                                                                                                                                                         | First sketch of visual expression                                                                                                                                                                                                                                                                                   |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![Color scheme](./img/1.png)                                                                                                                                                                                                                                                         | ![Landing page sketch](./img/2.png)                                                                                                                                                                                                                                                                                 |
| I am after a colorful and friendly expression, with parallels to the whimsical combinations one can expect at a true potluck event. This color palette, I feel, I can tone down if needed (shades of blue, nothing but calming), and throw in energizing accents wherever I want to. | I made a sketch of a landing page to get a feel for what it might be. I like the abstract geometries and the dynamics it brings. I plan on adding some visual elements to the left, food items in green line art (that might move, gently, on scroll). The phone will display a visual sneak peek of an event view. |

## [2026-06-17] More foundations

I spent some time during the morning on looking at available domains. I was close to purchasing knytis.net, but discovered a Lovable app on knytis.app that actually does something similar to what I am planning. I will obviously hand craft _this_ app to my own liking, but I might revert back to knytkalas.

As of 09:45 [knytkalas.net](http://www.knytkalas.net) is mine!

I plan to host the thing at home, later, and found that NameCheap (where I bought the domain, because.. well, cheap) had some limitations. No SSL-certificate (people would get warnings if they tried to go to https://www.knytkalas.net), for instance. I created a free Cloudflare account and got that, including instant DNS-updates (for when I want to redirect the traffic somewhere) and according to them some security features. I connected the domain, and changed the nameservers so that Cloudflare handles the traffic from now on. Redirected it to a temporary placeholder at github pages, for now. I had Gemini answer a lot of questions for me during this process, which helped me understand some of which was new to me.

With that distraction out of the way, it was back to focusing on the scaffolding of the app flow, using Figma to draw out a sketchy flow chart.

![Flowchart sketch, made with Figma / FigJam](./img/4.png)

**To forego scope creep, I defined my MVP SCOPE:**
Landing page. Google auth (signup/login). User details added on signup, including dietary profile. Dashboard listing events the user hosts or is invited to. Create/edit event (occasion, date, location, description, host-selected contribution categories, contribution deadline). Shareable invite links → invite landing page. Event details page (host and guest variants). RSVP with editable status. Guests add/edit/remove their own contributions within open categories, each tagged with dietary flags. Dietary issues shown for both users and contributions, with a filter to see what's safe to eat.

Created a local postgreSQL db for dev, and managed to connect it to Prisma with guidance from their docs (I basically just followed their instructiosn step by step). The new tables confirm that the migration worked.

![Tables shown in DBeaver](./img/3.png)

I developed my data schema. Lastly I ran the Better Auth CLI to generate its required models (Session, Account, Verification), which also added fields to User. I ran into a Prisma 7 vs pnpm bug, but I got some help by Claude to scan the web for solutions and resolved it by adding the package with prismas client runtime utils as an explicit dependency.

Next time I merge a branch into main I'll try to remember to use --squash for a cleaner history. And with that, this day is officially over.

## [2026-06-18]

I followed [Better-Auth's documentation for authentication with google](https://better-auth.com/docs/authentication/google). First thing this morning, I created a project over at [console.cloud.google.com](console.cloud.google.com). From there, I set up the credentials as per Better-Auth's instructions. Auth isn't open for anybody, until the app is published and later approved. For now, I have a added list of test users from my family, who will be able to use the service.

One of the scripts I ran during installation introduced a src/lib folder for prisma.ts. I moved prisma.ts to utils, to clean up the architecture and adhere to the "everything in root" structure I got from installing next.

I have yet to decide how I organize my components in this app. Next time I will read up on architecture best practices in Next.

For now, there is a one tap button that works with Google authentication. It triggers their own modal, where the user is prompted to select an account.

And the startup-phase of my project is a wrap!

![Tables shown in DBeaver](./img/5.png)

## [2026-07-02]

New "sprint", or phase, initiated! **User is able to sign in with their google account, and sign out. If user doesn't exist, a new user can be created**

I found an hour or two, and decided to spend it on architectural decisions. I consulted with [Next docs on project structure](https://nextjs.org/docs/app/getting-started/project-structure), and asked what Claude had to say in the matter.

I refreshed my memory on Next's app routing, and how components can be safely colocated without initiating routes. However, I prefer the cleaner separation, where the app folder is solely for routing purposes. For this project, I decide on a feature driven architecture.

Components: Shared UI components  
Features: Feature modules  
Utils: Core utilities  
Types: Global types

Each feature will be structured as follows:

- Components
- Hooks
- Services
- Types

I read something about explicit exports through multiple index.ts files. It seems interesting, but I decided against spending time on pursuing that.

I also [need to add a route for Better Auth integration](https://better-auth.com/docs/integrations/next).

To do this, I create a route file inside `/api/auth/[...all]`

The rest of the setup, I have already done, it seems. I got some errors with the generic one tap button. After a lot of troubleshooting, I resorted to creating my own login buttons (which I am going to prefer anyway; and googles errors are gone from my console!). Auth now works!

![Auth sequence](./img/6.png)

(Daily annoyance: Apparently Google has deprecated the individual access to Gemini Code Assist. If I want to keep using it, I need to migrate to their own Antigravity IDE.)

## [2026-07-03]

The better auth useSession() hook I used yesterday, for a temporary component verifying that the Google authentication works, is client side only, and hence breaks the [data access layer (DAL) pattern](https://nextjs.org/docs/app/guides/data-security#data-access-layer) I am going for.

The [better-auth docs describe what I believe is the server equivalence, the auth API](https://better-auth.com/docs/concepts/api).

I need to juggle some concepts here, simultaneously reading up on [CRUD with Prisma](https://www.prisma.io/docs/orm/prisma-client/queries/crud).

Even though all components are serverside by default, explicit import 'server-only' is added to everything in the Data Access Layer, to prevent Next from bundling and exposing it with client side code.

Since Prisma and its adapter automatically points to my User table, Better Auth automatically adds a User row when someone authenticates themselves. I have no way of telling if they have done the onboarding, declaring allergies etc, so I add a bool ("onboarded") that defaults to false to the schema.

Worked on getUser, getSessionUserId and onboardUser (create user, but creation is technically done as soon as someone verifies their identity with google).

Claude gave me a nice quote, during one of our tutoring sessions: "Don't return what nothing consumes". Would make for a great embroidery above my workstation.

I wrap up the day with a hint of functionality in the sign up process. User verifies themselves with their google account, a row in User table is added. They fill in their details in a form, which is then updated in the database.

![User input for signup](./img/7.png)  
![User info appears in DB](./img/8.png)

client form → typed FormData extraction → Server Action with validated enum values → DAL update

Next time, I will add logic to the issue management. If they indicate that they don't eat dairy at all, lactose should be crossed out as well. Same goes for vegans and everything animal based.

## [2026-07-04]

Didn't have much time to spend on code today, but I managed to add an utility function for formatting dietary issues as described above, and mapped my theme colors to global variables.

**WCAG CHECK**
FG #0D1821 /BG #EFEFEF - AAA
FG #0D1821 /Card BG #F9F9F9 - AAA
FG #0D1821/ Primary #7FC8F8 - AAA
FG #0D1821/ secondary #FF6392 - AAA
FG #304C89 / accent #FFE45E - AA (on normal text, AAA on large)
FG #0D1821/ success #40C9A2 - AAA

## [2026-07-06]

(4h + 2h)

String up the routing in the app folder and am rethinking my original modal ideas. They get messy on mobile, and focuse wise certain steps would benefit from having a dedicated page.

This will likely, of course, be developed along the road, but here is my foundation as of today:

![App routing](./img/9.png)
![Updated flowchart](./img/10.png)

Poppins is everywhere, and I debated whether adding to the overuse of the. However, it is clean with nice geometries, reads friendly and clear. It stays. For featured headlines, "Bagel fat one" is what ignites the party.

![Font pairing](./img/11.png)

The next/font module is already in place with /google, so all I need to do is to add my fonts to the import in the root layout, and update the globals.css.

I have heard a lot of good things about shadcn, and have decided to try it. Here goes.
`pnpm dlx shadcn@latest add button`

Strategic or not, did a 180 and decided otherwise. I'm fine with good old Tailwind and CSS. There are enough new concepts and abstractions to deal with in this project.

Spent some time on a button component, with four types and three different sizes.

Since we are allowed to use AI in this project, I am cautiously looking for a balance between having it help me while not diminishing my joy in the craft and ownership in this. One example is when I had an issue with outlining my "Knytkalas" text in the header. It came up with an overlay strategy, and handed me functioning code for that.

![WIP landing page](./img/12.png)

My strategy now that I have a foundation, is to work through my project following the flow chart. I'm currently at the landing page. I will not wait for it to be refined, but I want the functionality and outlines of it to be in place before moving on.

I am trying to wrap my head aroun whether I need global state. In that regard, fullstack Next is not like frontend React. I can safely access my DAL from server components.

Found a couple of hours in the evening. Added missing pages to links from landing page. Tweaked stuff to make navigation between the diffent routes work, as well as very rudimentary styling. Added pattern SVG export from Affinity as hero background.

## [2026-07-07]

(3h +1h)

Refined the "move to the top of the home page" functionality of the logo, by moving it to an invididual component, "use client" and make use of the window element. I still have an anchor page on "about" which looks a bit messy in the URL, it is not in the top of my backlog but it is there.

![WIP landing page](./img/13.png)

Kept working on the landing page. Spent some time on stacking order and a switch fallthroug-bug. I have a very crude landing page now, which obviously needs refinement. I will leave it as is, for now, while I focus on scaffolding the rest of the app and its functionality.

Worked on the redirects. To avoid people introducing absolute redirects to other places through my auth, I wrote a little util that validates paths. I spent some time chatting with both Claude and Gemini on the design and functionality of this.

## [2026-07-08]

(2.5h + 1.5h + 2h)

Today, I tackled the previously non-existing dashboard. Created UI components and some utils, working with mock data. Layout itself is scaffolded with tailwind grid + flex. Still a lot of tweaking to be done with the UI, but I'm aiming for a functional app before polishing. No responsiveness in place whatsoever. Next step is setting up some services.

![WIP dashboard](./img/14.png)

I forgot about the scope I had set for this particular branch, and happened to do some off topic work in "signup-login". Worth noticing and correcting in future work, however as I am soloing this it doesn't really matter past the slight annoyance.

In my previous projects, where I have worked with databases and backends, I set up scripts for seeding mock data in a db. This time I took the shortcut of adding some stuff manually to the events table through DBeaver's GUI.

So where are we, now.. There is a skeleton for a landing page; same goes for dashboard. Needs work and refinement, but we have something. Dashboard loads signed in user's own hosted events. Events attending are still just placeholders. Sign in and sign up with google works!

And, a git win, I did remember to squash during merge this time 😁

## [2026-07-09]

CRUD for events. Not as straight forward as I first thought. What, delete, done. Right? No. Cascading deletes? Stale references? FK errors from Prisma? What happens on the guest's side? Do their invites just disappear? Or does the UI reflect that the event has been cancelled? Brilliant idea, just deactivate it! But storage..? I'm in deep water. I put all of this into Claude, which helped me sort my thoughts. In the end, it was simple as adding an optional field to the Event schema: deletedAt DateTime? ✅

`npx prisma migrate dev --name add_event_deleted_at` for migration
(also had to rebuild the prisma client, always forget that and have to look it up!)

`pnpm add lucide-react` Added open sourced Lucide for icons.

This is the first full stack app I build from scratch in Next, and I'm learning while I go along. Tried to come up with more ways to utilize AI, and asked Claude how well my project utilizes Next:

> What's working well
>
> - Real Server Components throughout — app/layout.tsx is async and fetches session data directly server-side, no unnecessary client wrapper.
> - next/font/google wired properly via CSS variables (self-hosted fonts, no layout shift).
> - next/image in use for the hero.
> - Server Actions ("use server") genuinely used for getCurrentUser, onboard, etc. — not faked via API routes, which is the idiomatic Next 16 way to do mutations.
> - Custom not-found.tsx.
>
> Missing — natural fits you haven't reached for yet
>
> - No middleware.ts anywhere. Your login redirect (useAuthRedirect.ts) is entirely client-side: "use client" → useEffect → fetch user → router.push. That means the page renders once, then redirects — a visible flash. Middleware runs before the page renders at all, so an unauthenticated user gets redirected server-side with no flash. This is the single highest-value gap to close.
> - No loading.tsx / error.tsx / Suspense anywhere. Riust blocks the whole page with nothing shown. Theseare file-based in App Router — dropping a loading.tsx next to a page.tsx is close to free.
> - No per-page metadata. Only the root layout sets a title, so /dashboard, /login, etc. all share one browser-tab title.
> - No revalidation strategy (revalidatePath/revalidatorth knowing about once you have mutations thatshould refresh cached data.
>
> One thing actively fighting Next conventions
>
> - Duplicate DB round-trips: app/layout.tsx calls getSessionUserId(), and getHostedEvents() (used separately on the dashboard page) calls it again. fetch() gets automatic per-request dma calls don't — so this is two real session lookupsper page load instead of one. Wrapping those DAL functions in React's cache() fixes it without restructuring anything.
>
> If you want the highest leverage for least effort, iuth redirect → loading.tsx on dashboard/event pages → cache() around the session lookups.

I will _definitely_ adjust my redirects with middleware to avoid clunky reloads. Straight to the backlog. So is suspense for layout while loading, but most UI refinement is deliberately kepts for last. Priority is a working app. Caching only took an import and method call, so that I did immediately.

So regarding middleware, docs tell me the middleware file convention in Next is deprecated and is now handled through proxy.js - which is more or less the same thing? [Spent some time with the docs](https://nextjs.org/docs/app/getting-started/proxy).

[This video on Youtube](https://www.youtube.com/watch?v=QKzWMdve6oY) gave me some takeaways:

- No auth in proxy
- Multiple execution contexts in Next -> cannot have middleware in the middle of the "chaos"
- Use it only for routing
- Use react cache() to lessen the impact of calling a lot of functions from the DAL

Also, the video offered a solution with better auth. I'll look into what I can recycle from that.

![coding snippet](./img/reference_from_tobi_mei.png)

I ran into the advertised issue of multiple execution context.

[A lot of "spike time" today. Read up on session management among other things.](https://better-auth.com/docs/concepts/session-management).

Server components are receiving searchParams automatically as props!

I will surely need a lot of time to digest all this, but I can wrap up the day with gated routes in proxy.ts, which helped reduce the redirect logic I had in place (needless having the components mount and render, only to forward the user somewhere else).

Got to close my next not-timeboxed-"sprint", "login/signup, landingpage exists". Good thing I deviated from the event CRUD plan I had for today, that will make for a great next chapter along with the rest of the CRUD-functionality I need!

## [2026-07-10]

(7h)

I love discovering little "gifts" here and there, in the frameworks and libraries I use. I struggle with something, and suddenly receive a gem of a tool that solves it! Today I am grateful for Prisma's different automatic types.

Powered through most of the DAL functionality for CRUD of users, events and invites. Haven't touched contributions yet.

Will implement the currently supported functions in the dashboard first.

Also, If I have time I have plans for the UI. Going for a completely different look.

Reorganised my dashboard routing, by moving event to a subroute. Moved some UI to a layout.tsx which subroutes will inherit. Looked into dynamic routing in next docs, doesn't look too intimidating. Made one for events based on id. Services check if people have a role at the event, before getting the details from DAL and passing them to the page. Spent quite some time on bug hunts.

Some planning:
When host invites, they write a name of their own for the recipient and get a shareable token. As soon as the invitee signs in from that, the name is replaced with whatever they have in their account. That way, the event will have a list of invited people as well as their status
In the future, the app should probably have a friend/messaging feature and/or something elaborate, but this should work for now.

2do, update the Schema with a name field:

model Invite {
...
guestName String // host-written placeholder, "Bob"
guestId String? // set once they sign up/in
guest User? @relation(...)
}

When I get back from another week off, I recommend myself to start with reading all of the data to the event details page and add some functionality for the host. Send invites. Edit. Delete. And so on. Goodness I have a lot to implement. Good thing that's a problem for later. Cheers! 🌞

## [2026-07-20]

(8h)

Started by adding the above guest name to Invite, did a db migration and a prisma client generation.

Doing the form creation component, I'm facing some challenges with typing. IDE and AI are inferring deprecated types (FormEvent). Found the solution, changed to React.SubmitEvent<HTMLFormElement>. Also it will take some getting used to not needing the e.preventDefault and passing FormData directly.

Created functional event details page. Shows occasion, description, date/time, response deadline countdown, location, host name. Reacts to whether it is in the past or has been cancelled. Host gets options to send invites (actually sending/sharing the invite doesn't exist yet, it just created an invite instance) and can toggle cancel/republish the event (with host endpoint auth check on the server side of things). Also shows guests, with a collapsable participants list.

Events can be created by a form -> services -> DAL.

Schemas were updated with guestName and totalGuests for Invite, and all of the categories are active per default on events.

Spent some time on bug fixes and TS+Eslint complaints.

Have begin wiring up functionality for sending and receiving invites, starting with an invite token landing page.

One of todays main takeaways was `connect` with Prisma, to link related records.

## [2026-07-21]

(3h + 4,5h)

Ongoing struggle trying to find balance with AI. I want to ensure that I learn from this project, and I do enjoy coding, but I also realise that I am soon going to be ejected into a world that is heavily dependent on LLM accelleration. In side projects, I have left the reins to Claude. I think my current conclusion is that that approach requires a Big Design Up Front. Iterations are, in my limited experience, messy unless the direction and instructions are razor sharp to begin with. This project is very much a living process, being crafted as I go. Sure, I have my MVP-definition, but a lot of decisions are made underway. I do frequently ask for code reviews and discuss solutions. More than once, however, I have been given advice based on deprecated routines. Or in a manner that simply deviates from what I would like to build. More often than that, the advice is rock solid. This rant is not leading anywhere, other than describing my conundrum. It is useful but I'm not prepared to hand it the steering wheel. In an episode of FOMO I had it generate a component for sharing on socials. Which I deleted. However! Claude is **extremely** helpful in debugging! ⭐ I might be more inclined to use generative AI when it comes to boilerplate layout stuff. We'll see!

Spent a lot of time today on tracking flows in different scenarios. User needs different redirects, depending on whether they have a session, are onboarded or not and so on. Also, I need to keep in mind that I don't want the client components rerouting people, at risk of getting hijacked with malicious URL's. That is taken care of on the server side. All in all, a bit challenging, but fun!

![Visitor flow to invite page](./img/15.png)

The last step is a bit clunky, note to future self and the backlog, maybe just auto claim the invite and send user directly to the event page?

I have no idea if this is legit or bad practice, but I absolutely love this pattern: `Awaited<ReturnType<typeof getInviteByToken>>` for typing obscure function returns. It automatically stays in sync, and if it works, it works, yes?

Made a decision to scrap the "active categories" thing. I'll hardcode a bunch of categories for people to choose from and that's it.

Added a backlog item for later; where should error handling / throwing live? Right now it is missing in some areas and I don't think I've been consistent in which level I have put it. I want to study it in a diagram and make conscious decisions.

It struck me, that the event host didn't have any way to register contributions. Fixed it by auto generating an invite for themselves, upon creation of an event.

Did a massive leap on contribution functionality today. Added DAL for CRUD, and two supporting services. There is a very rudimentary UI component, adding a list of contributions to the event page.

I need to think the UI through tomorrow. I have been postponing it but it seems like it might be time.

## [2026-07-22]

(9h)

[I heard that indexes make db queries faster](https://use-the-index-luke.com/sql/anatomy). With Prisma it is as easy as adding @@index rows to the schemas. So I did that, cross referencing Invites to their Event and two User relations. Same for Events (hostId) and Contribution (inviteId).

Dropped my DB to get rid of messy placeholder data. `npx prisma migrate reset` Consolidated `getHostedEventsByUser` and `getInvitedEventsByUser` into one `getEventsByUser(id, role)`; they were nearly identical and we want to keep our code DRY, KISS and so on. Got rid of some hand written types from before, now that I have discovered the `Awaited<ReturnType<type of [methodName]>>`.

Added RSVP counts via a small util.

| BEFORE & DURING         | AT THE END OF THE DAY                     |
| ----------------------- | ----------------------------------------- |
| ![WIP UI](./img/16.png) | ![UI at the end of the day](./img/17.png) |

Kept working on wiring up UI functionality. Rebuilt the event detail page and the event card. Also rebuilt the sidebar. Getting really tired of the color scheme by now, but at the moment the structure is my main focus. If I have time I'll make it look better.

Tomorrow I'll make the RSVP response flow work!

## [2026-07-22]

(5h)

I've consistently used import 'server-only' in my DAL files, as per instructions in the next docs. However, [I just realised that I need to install a package for it to work](https://nextjs.org/docs/app/getting-started/server-and-client-components), and make imports rather than just declaring them.

`pnpm add server-only` I guess? And find and replace all "server only" with import 'server-only'. I'm also actively trying to ensure that all of my service functions check that user is signed in and has some authority over the resource before being allowed to edit stuff.

OOOOH MY GOD is time zone conversion a pain. There, I just needed to vent (working on the update event feature). Cherry on top are the hydration errors caused by discrepancies between server and client renders. It will now work for Sweden (and people in the same time zone), but when and if the feature of user's locale is introducecd in the future that needs to be taken care of.

I added functionality for guest to decline/accept invitation. If they are confirmed going, they can add extra guests. It checks if the user is actually authorized (an actual guest) to make rspv changes. Events can be edited, if the user happens to be the host. The person inviting a guest can uninvite them (right now only hosts can invite guests). They can't remove themselves, though. Made some tweaks to the dashboard layout, it still looks like 💩 but it's easier on the eyes as of right now.

I really, really, **REALLY** would like to test my code. However, that wasn't taught in our education. It goes in the backlog, and far up, if I find myself some extra time post done-MVP and ok-looking project. I asked Claude how I could approach learning a bit about testing within the scope of what I'm currently working on, and it said Vitest would be the natural choice for my project. It also recommended starting out with the RSVP/auth logic. So, duly noted for later.

Tomorrow:
Make a reusable component for profile editing (same way as I did with events create/edit)
UI CRUD for Contributions

## [2026-07-23]

Found a usecase for generative AI in this project that I can live with. Had Gemini generate a boilerplate form for me. Saved some repititive work to get started. Also, Claude is the best secretary. "What have I done today, since yesterday's commit?"

useActionState with Next Forms. Spike time! 📖 [Watched a video on Youtube](https://www.youtube.com/watch?v=6b9ob8dqqgk). Do not recommend that one, for the record, but it did paint an image of how to use it. Trying to read [https://react.dev/reference/react/useActionState](and comprehend the docs). Basically, I'll utilize useActionState() in my form client components (yay refactor), and they will give me state (current result of the action), dispatchAction (the function I'm passing to my form) and isPending (automatic loading state).

So right now I have manual state and manual submit handling, the way we were taught in school last year. I'm going to get rid of that and replace it.

My server component that the form calls need prevState (previous state) as argument, even though it isn't used. Then form data as per usual. In the end it returns an object with ok: bool (did it succeed?), the result of the DAL operation OR error message if an error is caught.

Added bring food feature for contributions. New client form (using useActionState and the next Form as described above), formats dietary issues using earlier logic (which I corrected a bit, had wired that one backwards..), calls the DAL for DB entry and does a revalidation of the path (refreshing whats rendered on the screen to reflect the new data).

Contributions are rendered in a list. Now it can point out conflicts between brought food and the users allergies/food avoidances.
Rudimentary sort function, either by user or category. User can delete their own contributions.

Asked my 14 year old to sit down and do some user testing. Didn't tell her anything about what she was looking at. She correctly deduced that this must be some sort of potluck event coordination service. "You can tell who is coming and let people know what you are bringing". She easily added a contribution (and I found a WI for the backlog: When the optional amt is left out, servings are rendered as 0 in the contribution list, not intended). Event creation was easy enough, until she got to the date part. She tried to enter it by numbers, which messed up the form and her event was not submitted 😢 Generated some frustration on her part, that I will have to remedy once i go full UX/UI/Frontend mode in the next spurt.

I'm going to take some time off the upcoming weeks. The functionality is, more or less, in place now. It's a rickety build, but it is there. I will doubtless discover a lot of quirks and stuff to remedy when I tackle this mainly from user's POV in the next chapter.

Note to self: First thing to tackle next time: put useActionState to use, enable the user in editing their personal settings. Then, make the thing look good! ✨

## [2026-08-10]

(8h)

Back after two weeks of enjoying the Swedish summer and not coding. First thing I did was reading through progress.md from start to finish.

In the post for 2026-06-17, I defined the MVP for this app:

- **Landing page**
  Current status: Not done. There is some boilerplate, but it needs content, refinement and responsiveness. Will be made a feature, with individual work items in my planning.
- **Google auth (signup/login)**
  Current status: It works. Needs styling (-> work item).
- **User details added on signup, including dietary profile.**
  Current status: Works, nees styling (-> work item)
- **Dashboard listing events the user hosts or is invited to**
  Current status: This works. Needs styling (-> work item)
- **Create/edit event (occasion, date, location, description, ~~host-selected contribution categories~~, contribution deadline).**
  Current status: ??
- **Shareable invite links → invite landing page.**
  Current status: Invite landing page works. -> work item: Generate a link to be copied in the UI. -> work item: Make it look good!
- **Event details page (host and guest variants)**.
  Current status: ??
- **RSVP with editable status**
  Current status: Works.
- **Guests add/edit/remove their own contributions within open categories, each tagged with dietary flags.**
  Current status: ??
- **Dietary issues shown for both users and contributions, with a filter to see what's safe to eat.**
  Current status: Needs UI work!!

Today, I worked on the landing page. Handmade some icons in affinity. Worked on content and styling. I'm still not **there** but we're getting closer. I decided against redoing the entire color scheme. My priority is to stick with the plan and getting this project done. Added a favicon and logo. Tweaked the UI some. New CTA section.

![Landing page at the end of the day](./img/18.png)

## [2026-08-11]

(8h)

Contributions UI. Dietary issues, showing all flags and highlighting user's issues.

Adjusted the secondary color (pink) slightly, to have it pass WCAG contrast with white in large text. ("Large text is defined as 14 point (typically 18.66px) and bold or larger, or 18 point (typically 24px) or larger.")

Did some further tweaks on landing page; improved hero graphics and styling.

## [2026-08-11] & [2026-08-12]

(not full working days)

Been working on the UI inside of the dashboard. Goal is to have something decent looking, functional. Bare-bones is ok atm. Wanted to be able to uninvite guests (maybe you'd sent an unintentional invite or acutely found yourself in a disagreement with uncle Ola, who knows) and one big takeaway was cascading deletion with Prisma. Since I have connected relations between my different entities, I need to tell it what happens when invites are deleted. In this case, related contributions go too.

Invite link is taken care of, generation of it from token and serving it through copy in the UI.

Login and signup pages redesigned (onboarding dialogue still to be done, added as workitem to my git hub project)

## [2026-08-13]

Today we are doing AI. Throughout the project, Claude and Gemini have been project reviewers, tutors and cheerleaders, but not allowed into code crafting (with one exception, Gemini made a boilerplate form for me once). However, now that I am close to a working MVP and have a design system in place (however unpolished it still may be), I want to shoehorn in a tab of AI work in here as well. I prepared my prompt, and had Gemini polish it. Claude got authorization to implement UI finish on two views: Onboarding (where you enter your name and dietary issues) and event invite. So, into Claude it went, as you can follow in the process below:

![Claude CLI screenshot](./img/claude1.png)
![Claude CLI screenshot](./img/claude2.png)
![Claude CLI screenshot](./img/claude3.png)
![Claude CLI screenshot](./img/claude4.png)
![Claude CLI screenshot](./img/claude5.png)
![Claude CLI screenshot](./img/claude6.png)
![Claude CLI screenshot](./img/claude7.png)
![Claude CLI screenshot](./img/claude8.png)
![Claude CLI screenshot](./img/claude9.png)
![Claude CLI screenshot](./img/claude10.png)
![Claude CLI screenshot](./img/claude11.png)

We also discussed and went into a solution regarding a code smell, where I had a database mutation following a GET request(invite was "automatically" claimed when someone else than the host was loading the page). Not optimal. Now claiming is an explicit action, like it should have been from the start.

It did what it was supposed to do and saved me some time. I don't know how I feel about it. But there it is. Generative AI. In my project. Check ✅

## [2026-08-19]

Not really spending a lot of time on this today, but I had some minutes and looked over my backlog. Most of it looks good, I'll tend to the last items during fall. I realised I had forgotten one view during my Claude session (the view where the user sees their settings; in later versions they should obviously be able to edit them, too, but here we are, sticking to the MVP), so that was quickly fixed.

Fixed navbar responsiveness.

A while ago, when my 14 year old test-ran this app, she encountered some unintuitive issues with entering the date. Today I learned that there is a way of opening the picker of input fields through .showPicker. So that was implemented on the date/time field, to hopefull resolve that.

## [2026-08-21]

Last day of summer break, in hindsight I am very grateful for my decision to spend part of it on a solid foundation for my graduation project. It means I will be able to focus fully on my upcoming internship, LIA 2, and the time that I do find to spend on this project will be about finesse rather than panic.

I'm thinking I will deploy it through Vercel and Neon today, raw as it is.

[According to GDPR.eu, I don't need a cookie banner / user's active consent for essential cookies](https://gdpr.eu/cookies/) to comply with GDPR and EPD. I only have better-auths's session cookie, to gate access to dashboard and releated content.

Added a delete account button on the profile page, wired to an existing DAL function through a new service. Did a component restructure, moved event related components to an event subfolder in app/dashboard/components. Had some issues with stale imports that weren't automatically updated (as they usually are w vs code?). Footer got an overhaul, added informational components for about/terms and conditions/privacy. Gen AI helped w drafts for the legal texts. [Visited Stack Overflow](https://stackoverflow.com/questions/76567184/html-dialog-element-in-react-js) and consulted with Gemini for my info modals, using `dialog`-tag. Hero image was slightly tweaked and optimized for deploy. Removed some leftover boilerplate graphics.

Ran into a couple of issues on deployment, most of which were cases of looking up ways to do things. However, there was a problem with the pre-rendering of one of my pages. Somewhere down the line, I had turned a page.tsx into a client component, in order to be able to access the calling URL. Wrapping the troublesome component in a suspense-tag solves that problem, since there is a fallback to show until the needed data is available.

Migrated my db to Neon by `DATABASE_URL="<connection string here>" npx prisma migrate deploy`

Final boss was google auth, but with some tweaks the thing is finally LIVE 🥳

![Knytkalas.net deployed with Vercel](./img/19.png)

Live app called for user testing; which immediately generated a nice pile of backlog items. Bugs were found, reactions and opinions were shared.

![User feedback](./img/20.png)

✅ Invite link was generated with localhost as base url, remedied with an env variable in Vercel

✅ Dashboard was boring to look at, with its grey background. Quickly added a faded version of the landing page hero for bg.

With that, sprint "functional ui" is closed and the next chapter truly is opened - Refinement!

## [2026-08-28]

- Fixed a time formatting issue on the invite page
- Event cards had a redundantly rounded left border; taken care of.
- Same roundness on "host" pill as rspv-status pill.

Invited a classmate for testing, and did some user testing on his project (which looked great!). He had an ambitious google form to catch feedback. That was a nice touch, which inspired me a bit.

## [2026-09-04]

After two weeks out in real life during internship, I am even more motivated to expand the horizon regarding AI. Where can it augment my workflow, how, and where do I draw the line? Good thing I have this personal lab for learning going on.

I decided to try out Claude Design, to see how it can help me polish my current state of things. I referenced it to my repo, and gave it a bunch of screenshots to work with. Apart from hitting the cap almost immediately, it was a joy to work with. Very interactive and intuitive, with immediate visual feedback.

Anyway, I created a branch and told Claude to enjoy itself and implement the changes. If the claude design session was a success, that proved to be the opposite experience. It generated a tonne of code, I felt like I lost control of my project AND the end result wasn't really nice. Good, that is where I will draw the line as of now and in this project. I will keep the design sketches I made in Claude design, and use it as a reference while I refine the UI by hand. Let's switch back to the main branch!

## [2026-09-06]

SUNDAY and overhaul time. Starting with Button.tsx, we are getting rid of inconsistent and confusing variants; replacing them with primary, secondary etc. Loading state is added, for a better user experience. Took more than an hour, including going through the following massive list of errors through tsc --noemit.

Navbar was second in line for cleanup. It had no route specific styling, now it renders differently based on whati s active.

Caught a WCAG contrast fail in the hero background vs font; adjusted the lightness to reach an acceptable level. Way darker than I would like, but hey, I prefer not excluding people.

Updated some wording in terms/about/privacy, while I looked over the footing component. Just some small tweaks, making it look okay on mobile.

Working on learning to use Records in typescript. It maps a collection of keys towards related properties. [This page was helpful.](https://www.typescriptlang.org/docs/handbook/utility-types.html)

I tried letting Claude write a pill component for me, which I implemented step-by-step. I find this approach easier to digest, than just sending it out on a field trip in my code. I learn things and I adjust the code as I go, making it fit my plans. However, I constantly need to look out for stuff it just gets wrong.

## [2026-09-13]

Worked on the appearance of content box, a container component that is heavily used throughout the project. Worked on the appearance of the event cards inside the dashboard. ResponseStatus got a cancelled state - both the host and guest cases now render a "Cancelled" pill when the event is deleted, on top of the existing GOING/PENDING/DECLINED handling. Trimmed some repetitive copy on the landing page (Hero, About),
tidied up a few inputs and buttons, swapped in a slightly updated phone graphic.

## [2026-09-14]

I WAS going to implement ux/ui changes to the event page. I did not. Ended up spending hours on exploring an idea I had for graphics. Made a sketch by hand and had gemini interpret it as a 3D-model figure, from there I went exploring in Affinity-land. Updated landing page with it.

![screenshot from affinity](./img/21.png)

## [2026-09-18]

UX refinement phase goes on. I picked up a Tailwind trick at internship this week, utility classes! Got rid of a lot of clunky repeated inline styling in my form inputs. Kept working on the event page, and poked around in other places while I was at it..

## [2026-09-25]

During today's short session, I DRY:ed up some styling by adding a text-h1 utility class. Created a loading spinner component and added a loading state to my UI component ContentBox. Had a time/date hydration error, AGAIN, which I fixed by formatting the string before sending it off to the component. Did some reworking of the guest list and the contribution cards. Had some quirks on the responsive side that I remedied.

## [2026-10-02]

Seeing as I see an end to this project on the horizon - I have some layout issues and error handling that NEEDS to be done before turn-in, the rest is honestly just "nice to have" and not within my MVP-scope - I figured it would be nice to get started on the report. I added the report as an epic to the github project, and started a feature for the setup and layout of the file. I like Affinity, so I decided to create my document there. Went in, installed the fonts to match with the app and translated the colors to swatches.

Meanwhile, it struck me that this tedious mapping would have been an excellent chore for Claude.. With this week's newly gained insights on MCP's (namely Figma's), I found a way to connect the two. Sadly, there is currently only support for Claude desktop. I was going to set up a simple master layout for the text pages, but figured I might as well throw my LLM-service at it and see what happened.

"I want you to create page layouts (master pages) for me. Use only font poppins with appropriate styling and the existing swatches."

However, it quickly reached a blocker. It cannot autonomosly create master layouts, due to the exposed Affinity scripts in their MCP. Bummer. I had to create empty layouts for Claude, before it could fill it with some text boxes. At that rate it almost began to seem like a waste of time, since it was the scaffolding I was after cutting corners on. But I wasn't ready to give up just yet, so I created the pages for it. Now, Claude, if you could please map my intended typography styling to style settings in Affinity, that would really make me happy.. And of course it cannot create styles from scratch either. This exercise proved to be both token- and time consuming, but it is very interesting to explore the possibilities and limitations. Totally worth it!

In regards to the github project and planning; I have been cutting myself some slack on the methodology. I'm a solo dev and I decided it is fine if I am not militant about dissecting epics into features before adding work items. I have not been super ambitious about writing user stories either. Had I been collaborating with other people, being stricter on the agile stuff would have been a big focus; for sure.

## [2026-10-09]

I went on a side quest, adding branding and other details needed in order to open up registration with google for the public. However, I soon ran into issues. The domain is not registered to me (yes it is). The branding may not be mine (yes.. Yes, it is). I don't have any information about privacy and terms and conditions. YES, I, in fact, do! I was welcome to file an appeal and wait for a couple of days for a response. How about no. Into the backlog you go. For this project we'll be absolutely fine with the test user cap of 100..! I am going to ask the source of this entire venture, my family, to provide me with their gmails for whitelisting, so we can plan an event for testing some time soon.

Error handling. A topic long overdue. [Today I went to the docs for a well neede spike, reading up on error handling in Next.js](https://nextjs.org/docs/app/getting-started/error-handling).

It tells me to create an error.tsx inside a route segment, and to export a React component telling the user something went wrong. It also mentions sending the error to an error logging service. That would be fenomenal, but I am sticking to my scope. Into the backlog that goes. Back to the error files.

Apparently Next.js errors will handle errors through these error boundaries, that are created by adding these error.tsx:es. Errors during rendering will then bubble up to the nearest parent error boundary. I added one to the /dashboard subroute, meaning it will preserve the layout with nav bar and possibility of going somewhere else when things go wrong in there. I also added one to the top, if something went wrong before signing in. It would be really nice to develop the UX side of things with these error pages; I'll add that to the back log. For now I'm happy that they are implemented and prevent the site from totally crashing. Note to self & backlog, the docs also mentions adding "retry" through props.

![Error message in dashboard layout](./img/22.png)

![Thrown error](./img/23.png)

To ponder next time I work on this, hopefully tomorrow:

- Do I throw errors in my DA? Where do I catch these, services? What then?
- Auth checks in DAL according to the docs, as already implemented in onboardUser. Throw if fail.

## [2026-10-16]

In the app, two types of errors occur. Expected errors, like when a user tries to submit a partially filled out form, or unexpected errors where something is actually "broken".
The docs, previously linked in the last log entry, tells to handle the expected errors with return values, rather than throwing errors. Meanwhile, unexpected errors are where errors should be thrown and caught with an error boundary.

proxy.ts → optimistic check: "is there a session cookie?" → redirect to /login
DAL (data/dal) → secure check: who is this, are they allowed, return a safe DTO. Throws on violations.
Server actions → parse and validate input, call the DAL, return { error } for expected cases
Pages (RSC) → call the DAL, notFound() when nothing comes back, render
Client → useActionState / useTransition, show { error }, boundaries catch the rest

# [2026-10-17]

I have a feeling I did this in the wrong order, not spending enough time on error handling from the beginning. Oh well, learning by doing. Extended spike here, reading up on error handling in next.js.

First thing I did today was to check for error thrown on expected mishaps, since the docs are clear about returning a descriptive object instead of throwing in those cases.

After doing C# tutorials it feels completely wild returning objects with error: message, but that's what I am doing for expected errors in my DAL functions now. It of course had some cascading consequences, where I had to follow the trail and adjust what services and other layers expected and handled. It seems like the point of the division is for the error message (in the returned object, not thrown) to actually reach the user? Or at least it is an important effect.

I had to refresh my knowledge on the "new" hook useActionState when refactoring the OnboardingForm component. When I'm not squeezed like a lemonadeized lemon for time and energy, I will do an in-depth dive on this. Right now I'll leave it where I kind of know how to use it with a form.

I remember feeling "duktig" when implementing some try/catches throughout; but during this round I found that some of them only resulted in swallowed errors. That's taken care of now.

What a rabbit hole, this error handling business is. Hello new acquaintance useTransition. This hook comes with a pending state and a space for a callback method (always called action, [according to the docs](https://react.dev/reference/react/useTransition#displaying-an-error-to-users-with-error-boundary)). This enables handling returned error objects (expected issues) differently from thrown unexpected errors. The latter ends the transition and will let the error bubble up and reach an error boundary. The former can be dealt with in the UI.

I had Claude act secretary for me during the error-handling induced refactoring and blasted some really bad upbeat music in my headphone, while cursing my way through the chains and my Saturday.

![Checklist refactoring](./img/24.png)

Side note:
Not sure I have covered active scope revision I did during the work. If not, here goes:

- Dropped editing contributions. Deleting and re-adding if needed covers what is sufficient for my MVP
- Higlighting dietary issues with contributions gave a clearer overview.
- I think I initially had an idea about the host defining categories for each party. I scratched that.

# [2026-10-18]

Turned out to be a weekend-project, this. Crunched for a couple of hours and finished the list.

Added a missing auth-check to create invite service. Only the host is now permitted to send invites.

Test drive booked for first Sunday of Advent. More on that later.

Found some issues with buttons width in certain breakpoints inside /dashboard. Put Claude on fixing that (it was a matter of adjusting classes across several components). It was also put to work on finishing the useActionState implementation I did on the forms. I had an unwanted side effect where the forms were cleared on trying to submit an invalid input. The "old" workaround with preventDefault isn't in line with the docs on this. The workaround works, but it bypasses the central idea of building around the form action pattern. So instead the server actions now return the submitted values together with the error, and the form uses them as defaultValues. When React resets the form after the action, it resets to what the user typed rather than to empty fields. On success, createEvent redirects straight to the new event, so the old success screen is gone.

When reaching the last "chain" on my list, I let in Claude and gave it a longer rein.

getInviteIdByUserAndEvent.ts was a duplicate, getEventDetails.ts already took care of the same thing. Its one call was replaced.

Got a complaint from an iPhone 12 user, that the kerning in the hero was ugly on smaller screens. Indeed it was, added a custom breakpoint xs to accommodate for styling that fits the smallest of screens.

Also fixed a bug that had people redirected to landing page when people signed up from the login route. Better auth apparently has a built in method for that, yay, newUserCallbackUrl. No need for manual redirects, if you're new you're just sent to onboarding with your next target as where you originally wanted to go.

Listed dietary issues for guests on the event page, added a util that converts to a vegan pill if all animal based things are checked.

# [2026-11-09]

This weekend was exciting. Users are starting to enter the app. And I have gotten some really valuable feedback.

Most are reluctant to join, which implies that the setup is causing too much friction. My hypothesis was that a google login, without need for separate Knytkalas credentials, would be easy to digest for my intended users. However.

One (not overly tech confident) user reported issues with signing in. We agreed to look at it together whenever opportunity arose, and here is what I observed:

User opened knytkalas.net on iPhone (unknown model), Safari
User got to the sign in dialogue, but was presented with a different e-mail than the one I was previously asked to list as a testing account on google cloud console.
User was reminded which mail it was, entered it.
User was sent to an extra validation step with Google, which caused some irritation.
User had to open their gmail, wait for a notification, and follow through with a several step dialogue. Endgame was confirming their identity with a number provided in the browser.
FINALLY user was signed in.
Once inside the application, they had no events (since they didn't follow the invite link to sign in)
Back to Messenger, where User had a private message with the generated link with their invite token
Click it
Open up knytkalas.net with the invite
.... but....
Inside of the Messenger app's own browser, where they were NOT signed in
You can feel the frustration brewing through those lines, right?
It came to a point where I had to intervene, or else the progress would be truly cut of then and there. I showed them the three dots in the top right corner, where they were presented with the option of opening the link in their standard browser. Back to Safari!
The invite now presented with them a button to join the event. "Join this event". All they ever wanted was to inform the host, yours truly, that they did NOT intend to attend this event, due to circumstances.
This addresses something really important, I need to rephrase this to mirror what the user actually is doing. Opening the event to send their RSVP.
They finally found their way into the event, and seemingly hated every minute of it.

Lessons were learned.

# [2026-11-29]

It's been quiet in here. I have been focusing on finishing my internship, and on getting my report for this course on track.

Most of the guests had no issues with using knytkalas.net as intended. Unfortunately, almost every household participating in the planned event were struck with varying degrees of colds and we have to cancel. The communication regarding that took place in the usual Messenger chat thread, but the load that my little app managed to take was noticeable. We have initiated a new event for Christmas Eve, leading to no trailing questions at all this round. I have hopes, and they are high. I also have a lot of features and improvements I want to implement, once the project is graded. During my internship, I have become buddies with Claude, and I intend to unleash the two of us on the repo when it is no longer a school project.

# [2026-11-30]

Back in the code, found missing authorization in two server actions. Anybody could add contributions and delete someone else's account. Oops. Added checks following already established patterns (signed in user? no? get out of here, etc).

| Before                                       | After                                       |
| -------------------------------------------- | ------------------------------------------- |
| ![Account deletion before fix](./img/25.png) | ![Account deletion after fix](./img/26.png) |

I also cleaned up the dietary preferences, since that could be considered health data and would supposedly be violating GDPR to keep after deletion, and removed the guests name from all and any invites.

# [2026-12-02]

Got some feedback. Events-page is BORING when you don't have any events. Added an illustration to cheer things up a bit.

| Before                               | After                                                                          |
| ------------------------------------ | ------------------------------------------------------------------------------ |
| ![No events](./img/empty_events.png) | ![No events, but with graphic and a CTA button](./img/no_events-decorated.png) |

I also cleaned up the dietary preferences, since that could be considered health data and would supposedly be violating GDPR to keep after deletion, and removed the guests name from all and any invites.

# [2026-12-03]

Today I got even more valuable user feedback, from one of my dear classmates. These are today's findings:

**Inviting guests wasn't obvious.** She had added a guest by name, and then asked how that guest would actually get invited. The answer is "Copy invite link" in the guest list, but that wasn't clear to her. The invite creation sits at the bottom of the event page, in the guest section, so it's easy to miss.

**"Add guest" was mistaken for inviting guests.** In the status block, the host can add extra guests. She assumed that was where you invite people. It's actually meant for +1s who don't need their own link, like kids or a grandmother. The wording doesn't say that.

**A quick note on names:** the name the host types in is replaced by the guest's own profile name once they claim the invite. Until then, the invite greets them with whatever the host wrote. So "Mr. Poopypants" would show up on the invite. If hosts are being silly, it is on them.

**The link preview is plain.** Shared in a chat, the invite only shows the generic app title and description, with no image. Invites deserve their own festive preview, like "You're invited!", and a share image.

**Suggestions that came out of it:**

- Move invite creation higher up, either into the status block or above the guest list.
- Make it a clearer button, with an icon and a stronger color, like "Create new invite".
- Possibly one entry point where the host chooses: Either a guest with their own invite link, or a +1 who just tags along.

This has been bugging me for a while, and the feedback confirms it. It needs a bit of restructuring, so it goes to the backlog. I'll fix it if I have the time, otherwise it's a future iteration. Same goes for letting users add each other as friends and invite within the app, instead of passing links around.

Also, I updated the 404-page with a gubbe holding a 404-sign. Priorities were made.

# [2026-12-04]

Writing my report, checking results vs my initial MVP. Some edits were made along the way, that's fine, those were motivated. Except for one. Leaving out implementation of editing contributions didn't sit well with me. Spent some hours on that today, following the same pattern as creation and editing of events.

# [2026-12-07]

My existing legal texts were shown as modals. Google requires URLs to make registration public. I had Claude move the existing content to separate pages.
After some back-and-forthing with Google, the app is now published and anybody can register. Nice!

Part of the recent user feedback was remedied. "add guest" was confusing, I developed the text a bit to explain that it is about extras, such as kids. Guess it's not perfect if I have to explain it in text, but it's something. The separate invite button is kept in the guest list, to make that connection clearer.

When the guest list is collapsed, the counter still shows. If I have time, I will add a summary to the closed contributions card as well.

Response deadline is removed. I should motivate it. The truth is, I didn't want it and it went.

When events are updated or cancelled, they call revalidatePath (meaning the page is updated and doesn't show stale data, bugfix)

The forms were a bit wonky. They share size and styling now at least. Claude got the honor. Checkboxes get their colors from the color scheme.

Clicked around and tested the app on my own. I had two buttons on the invite; one leading to sign up and one to sign in. Thing is, both these screens requires the user to click the GoogleLogInButton I made. So it seemed reasonable that here was a click to be saved.

Also, had a new user test the app today. They are quite young and very well versed in using their phone. They received the link, and not even a minute later they had added their first contribution. "This was extremely easy", was their verdict.

# [2026-12-08]

My young tester uncovered a bug yesterday, showing up in prod where the server runs on UTC while my own computer does CET. I had created an event for Christmas Eve, with start time 14:30. They were in shock that the start time was way past Kalle Anka. I checked my Prisma schema, and it just plainly states date. Google confirms that Prisma handles all times as UTC per default. However, whenever someone enters a time through the create event form, the form sends the time without a timezone. The fix was to convert to UTC before it is sent to services and dal for event creation, and to add timezone to server formatting functions.

Also. I was writing my report, and came to the topic of discussing the architecture. I have a solid structure in place, but have managed to cluster far too much in a bloated "dashboard" feature. This is now remedied, by breaking out guests, account, invites, contributions and events. There are some interfeatural dependencies. They only go one way though, and the main composition between features happens on page-level.

![features structure before and after](./img/27.png)

Oh, and I accidentally spent my evening redoing the contributions list. The cards took up way too much space once people started adding stuff.

| Before                 | After                 |
| ---------------------- | --------------------- |
| ![Cards](./img/28.png) | ![Rows](./img/29.png) |

# [2026-12-09]

Fixed some linting errors. Updated metadata. Looked at the onboarding in phone and decided to split it in two steps, to make it less overwhelming.

Styled and grouped the guest list in a similar fashion to what I did yesterday with the contributions.

# [2026-12-10]

Planned to dedicate my day to reading through the code, so naturally I ended up in Affinity with a little character for a currently slightly boring status box. Which I didn't even use. I did update the landing page phone wiht the current dashboard look though. And added a figure to profile. Enough with the procrastination. This refactoring business takes wayyy longer than intended. Went through UI, utils, general types and part of the DAL today. Will hopefully get through my features tomorrow.

# [2026-12-11]

The read through turned refactoring was resumed. Tightened the account deletion logic. Refactored the deletion into a transaction, so an account is never just partially (soft)deleted. (docs)[https://www.prisma.io/docs/orm/fundamentals/transactions]. All or nothing.

A recurring theme in my DAL was that I had a lot of extra logic turning data into DTO's. Completely unnecessary; these extra rows were replaced with a prisma select.

Managed to go through and clean up the rest of the DAL functions, and all features save contributions and events. Those are what Saturdays are for, I've heard.

Fixed a handful of bugs. Cleaned up dead code. Yay friday.

# [2026-12-12]

Read through and cleaned up the rest of the code.

# [2026-12-12]

Asked Claude to map some manual tests for me. I went through them as follows:

## 0. Automated checks

| #   | Do                 | Expected                                                               | Result |
| --- | ------------------ | ---------------------------------------------------------------------- | ------ |
| 0.1 | `npx tsc --noEmit` | No type errors                                                         | ✅     |
| 0.2 | `npm run lint`     | No errors                                                              | ✅     |
| 0.3 | `npm run build`    | Build succeeds (catches `server-only` imported into client components) | ✅     |

## 1. Routing and access (proxy.ts)

Logged out:

| #   | Do                            | Expected               | Result |
| --- | ----------------------------- | ---------------------- | ------ |
| 1.1 | Go to `/`                     | Landing page           | ✅     |
| 1.2 | Go to `/dashboard/events`     | Redirected to `/login` | ✅     |
| 1.3 | Go to `/privacy` and `/terms` | Pages load             | ✅     |
| 1.4 | Go to `/nonsense`             | Redirected to `/login` | ✅     |

Logged in as A:

| #   | Do                               | Expected                          | Result |
| --- | -------------------------------- | --------------------------------- | ------ |
| 1.5 | Go to `/`                        | Redirected to `/dashboard/events` | ✅     |
| 1.6 | Go to `/login`                   | Redirected away                   | ✅     |
| 1.7 | Go to `/dashboard`               | Redirected to `/dashboard/events` | ✅     |
| 1.8 | Go to `/dashboard/events/abc`    | 404 page                          | ✅     |
| 1.9 | Go to `/dashboard/events/999999` | 404 page                          | ✅     |

## 2. Signup and onboarding (new user)

| #   | Do                                        | Expected                                   | Result |
| --- | ----------------------------------------- | ------------------------------------------ | ------ |
| 2.1 | Sign in from `/login`                     | Lands on `/onboarding`                     | ✅     |
| 2.2 | Step 1: press Enter in the name field     | Goes to next step, doesn't submit the form | ✅     |
| 2.3 | Choose only lactose and finish            | Lands on dashboard                         | ✅     |
| 2.4 | Open profile                              | Correct name, lactose shown as dairy pill  | ✅     |
| 2.5 | Go to `/onboarding` again                 | Redirected away                            | ✅     |
| 2.6 | Go to `/onboarding?target-url=//evil.com` | Ends up on `/dashboard`, not evil.com      | ✅     |

## 3. Events (as A)

| #   | Do                                                   | Expected                                       | Result |
| --- | ---------------------------------------------------- | ---------------------------------------------- | ------ |
| 3.1 | Create event today 18:00 with location + description | Redirected to event page, time shows 18:00     | ✅     |
| 3.2 | Try to create an event in the past                   | Error message, form keeps what I typed         | ✅     |
| 3.3 | Create event without location                        | "Location to be decided" on invite page        | ✅     |
| 3.4 | Events list                                          | Both events show, cards OK on mobile + desktop | ✅     |
| 3.5 | Edit event, change time to 19:00                     | Saves, page updates without reload             | ✅     |
| 3.6 | Edit and set a past date                             | Error message, form keeps input                | ✅     |
| 3.7 | Check own guest list                                 | Host is listed as GOING                        | ✅     |

## 4. Invites (A creates, B claims)

| #    | Do                                             | Expected                                                   | Result |
| ---- | ---------------------------------------------- | ---------------------------------------------------------- | ------ |
| 4.1  | A: create invite named `"  Bob  "`             | Guest list shows "Bob", spaces trimmed                     | ✅     |
| 4.2  | A: create invite with 1-letter name            | Error "A guest name is needed"                             | ✅     |
| 4.3  | A: click Invite link                           | Button shows "Copied!", link pastes correctly              | ✅     |
| 4.4  | A: open the link                               | "This invite is for Bob", Back to event, time 18:00        | ✅     |
| 4.5  | B, logged out: open the link                   | "You are invited to…", host name, Google button            | ✅     |
| 4.6  | B: sign in from invite → onboarding (if new)   | Ends up back on the invite page                            | ✅     |
| 4.7  | B: click Join                                  | Event page opens, A sees B's profile name instead of "Bob" | ✅     |
| 4.8  | A: open the same link again                    | "This invite was claimed by …"                             | ✅     |
| 4.9  | A: create a second invite, B tries to claim it | Error "You are already invited to this event"              | ✅     |
| 4.10 | A: try to claim own invite link                | Error "You can't claim your own invite"                    | ✅     |
| 4.11 | Open `/invite/fake-token`                      | "Invite not found"                                         | ✅     |

## 5. RSVP and extra guests (B)

| #   | Do                                 | Expected                                  | Result |
| --- | ---------------------------------- | ----------------------------------------- | ------ |
| 5.1 | B: click Going                     | Status updates, A sees it after refresh   | ✅     |
| 5.2 | B: add extras (+), then remove (−) | Count never goes below 1                  | ✅     |
| 5.3 | B: click Declined                  | B's contributions disappear from the list | ✅     |
| 5.4 | GuestRow layout (A's view)         | Dots, extras, X, allergy pills look right | ✅     |

**Finding:** The "Bring contribution" button is not hidden when my status is Declined. A contribution added while declined was saved, but did not show in the list (declined invites are filtered out). When I changed my response to Going, the contribution added while not going showed up in the list. Off to the backlog with you.

## 6. Access control

| #   | Do                                  | Expected                                       | Result |
| --- | ----------------------------------- | ---------------------------------------------- | ------ |
| 6.1 | C (not invited): open A's event URL | 404, not an error page                         | ✅     |
| 6.2 | B on A's event                      | No edit/cancel, no X on others, no invite form | ✅     |
| 6.3 | B                                   | No X on own row                                | ✅     |

**Finding:** A signed-out user (with an expired session in the browser) opening an event link they are not invited to (prod, /dashboard/events/10) gets the error screen ("Something went wrong") instead of being redirected to /login. They also get the signed-in nav bar, which is not correct. When signed out it worked as intended, they were redirected to login. Not a big issue, goes on the backlog.

## 7. Contributions

| #   | Do                                                  | Expected                                | Result |
| --- | --------------------------------------------------- | --------------------------------------- | ------ |
| 7.1 | Create contribution without servings or description | Saves without errors                    | ✅     |
| 7.2 | Create with servings, description, contains dairy   | Saves, pills show                       | ✅     |
| 7.3 | Someone adds a dairy dish, B has dairy allergy      | Warning pill/highlight for B            | ✅     |
| 7.4 | Edit contribution, clear servings, save             | Servings disappear                      | ✅     |
| 7.5 | Delete a contribution                               | Disappears without reload               | ✅     |
| 7.6 | A views B's contributions                           | Visible, but no edit/delete             | ✅     |
| 7.7 | Grouping/sorting                                    | Grouped by category, OK with many items | ✅     |

**Finding:** The number of servings does not show in the contributions list. It is saved and prefilled when editing, but never displayed.

## 8. Cancel and uninvite (A)

| #   | Do                                                                   | Expected                                                           | Result |
| --- | -------------------------------------------------------------------- | ------------------------------------------------------------------ | ------ |
| 8.1 | Cancel event                                                         | Shown as cancelled, B sees it after refresh                        | ✅     |
| 8.2 | Try to create an invite on cancelled event                           | Form hidden or error, must not succeed                             | ✅     |
| 8.3 | Republish                                                            | Back to normal                                                     | ✅     |
| 8.4 | Uninvite an unclaimed guest (X). Check that claimed guests have no X | Guest gone from list. X only on unclaimed invites and Deleted User | ✅     |
| 8.5 | Uninvite in tab 1, click Invite link for same guest in tab 2         | Error message, no crash                                            | ✅     |

**Finding:** The invite page (link with token) does not say anything about the event being cancelled.

**Finding:** In 8.5, "Invite not found" is rendered above the "Going" headline in the guest list. It should be in the same card as the guest it belongs to, maybe below everything else.

## 9. Account

| #   | Do                           | Expected                                             | Result |
| --- | ---------------------------- | ---------------------------------------------------- | ------ |
| 9.1 | Sign out                     | Landing/login, `/dashboard` redirects to `/login`    | ✅     |
| 9.2 | C: delete account            | Can reach `/login`, nothing hangs                    | ✅     |
| 9.3 | Check event C was invited to | "Deleted User" in guest list, host can uninvite them | ✅     |

## 10. Visuals and responsive layout

| #    | Check                             | Result |
| ---- | --------------------------------- | ------ |
| 10.1 | Favicon shows in tab              | ✅     |
| 10.2 | Fonts and colors look as before   | ✅     |
| 10.3 | All pages at mobile width         | ✅     |
| 10.4 | Landing page, privacy, terms, 404 | ✅     |

**Finding:** The numbered lists on the privacy and terms pages are overkill and ugly. Remove the numbering.

## 11. Production

| #    | Check                                                | Result |
| ---- | ---------------------------------------------------- | ------ |
| 11.1 | Copied invite link starts with prod domain           | ✅     |
| 11.2 | Event created at 18:00 shows 18:00 (server runs UTC) | ✅     |
| 11.3 | Invite flow (4.5–4.7) on a real phone                | ✅     |

I fixed the quick ones (numbered list and conditionally hidden contributions button), the rest will be polish for later.
