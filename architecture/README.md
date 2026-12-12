# Architecture

Overview of how Clares stores, organizes and displays Gregorian chant sheet music on the device, and how the app reaches the stores. The product scope is in the [`README.md`](../README.md). The project is in the planning phase: anything not yet decided is marked as a proposal.

## Application

![Application architecture](application.svg)

Clares is an iOS and Android app built to work offline. Sheet music and audio are kept as files on the device itself, and a local database (SQLite, proposal) stores the index with each piece's metadata: liturgical season, solemnity or feast, celebration (Mass or hour of the Office), and the file's origin and rights. The app queries this index to build the library and the "Today" screen, and the viewer opens the corresponding file in full screen. Content comes in by importing the sisters' own sheet music and recordings and, later, through an initial package with free material only. There is no backend or cloud sync in the MVP.

## Build and Distribution

![Build and distribution](distribution.svg)

Since the app is mobile and has no server, the infrastructure comes down to building and publishing (proposal). A push to the repository runs CI on GitHub Actions, which asks EAS Build for the iOS and Android installable builds; the iOS build is produced in the cloud. EAS Submit sends the builds to the App Store and Google Play. EAS Update can deliver JavaScript fixes and content updates straight to the installed app, without going through store review. CI, the EAS project and the store accounts are not set up yet.

## Technologies

![Technologies by layer](stack.svg)

The only stack decision recorded so far is React Native with Expo, as stated in the personal projects brief of December 1, 2026. The other items in the diagram are proposals: SQLite with Drizzle for the local database, the Expo file system for sheet music and audio, and EAS for building and publishing. The sheet music format (scanned PDF or image, GABC notation, or a hybrid) is still open and determines the viewer. A backend on the usual stack (Fastify, Drizzle, PostgreSQL, Next.js) only comes in if content needs to be distributed or subscriptions charged.
