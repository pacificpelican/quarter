<p align="center">
  <img src="public/quarter-logo.svg" alt="Quarter logo: a silver quarter-dollar coin showing an iguana in a top hat" width="220">
</p>

*product name:*
**[Quarter](https://quarter.pacificio.com)** [🐙](https://github.com/pacificpelican/quarter-website "Quarter website source on GitHub")

*🥝🔪*

*an accounting application*

*by [Dan McKeown & pacificIO](https://pacificio.com) copyright 2019 Licensed under ISC License*

----

## Overview

Quarter is a small-business and freelancer accounting and client-tracking app. It runs as an Electron desktop app, or in a browser through the Create React App dev server. There is no back-end server and no account: every record is stored locally, in a [LokiJS](https://techfort.github.io/LokiJS/) database that lives in the browser's (or Electron's) local storage.

It tracks 12 kinds of records: expenses, revenue, accounts payable, accounts receivable, invoices, taxes, time, mileage, clients, prospects, pitches and interactions. Related records can be linked through drop-downs. The app also includes generic tools to browse, edit and delete any stored record, and an export view that shows all data as JSON.

Quarter is the end of a chain of three projects by the same author: [apple-picker](https://github.com/pacificpelican/apple-picker) (2018), a Next.js + Koa web app, [kiwi-knife](https://github.com/pacificpelican/kiwi-knife) (July 2019), a short-lived bridge, and Quarter itself (April to August 2019). See [History](#history) and [Comparison with apple-picker and Kiwi Knife](#comparison-with-apple-picker-and-kiwi-knife).

> **Status: preview software.** The app describes itself as pre-release and "not for use with production data". The descriptions in this README come from reading the source and git history; the accounting logic has not been audited or covered by automated tests.

**Contents:** [Quick start](#quickstart) · [Scripts](#available-scripts) · [Features](#features) · [Architecture](#architecture) · [Data model](#data-model) · [Internal APIs](#internal-apis) · [Building and packaging](#building-and-packaging) · [History](#history) · [Comparison](#comparison-with-apple-picker-and-kiwi-knife) · [Known limitations](#known-limitations) · [Project layout](#project-layout) · [Credits](#credits-and-license)

----

## QuickStart

- install packages: `yarn` or `npm install` (the dependencies date from 2019, including Electron 2 and `react-scripts` 3.0.0, so an older Node.js release may be needed; compatibility with current Node.js has not been checked)
- start a create-react-app development server: `yarn dev` (serves the app in a browser at http://localhost:3000)
- or start the desktop app in development: `yarn start`

----

## Available Scripts

- `yarn dev`: run `react-scripts start`, the Create React App dev server, for use in a browser
- `yarn start`: run the dev server and, once http://localhost:3000 responds, open it in an Electron window (`concurrently`, `wait-on` and `cross-env`)
- `yarn build`: run `react-scripts build`, which writes the production web bundle to `build/` (the packaged Electron app loads `build/index.html`; `"homepage": "./"` keeps asset paths relative)
- `npm run pack`: run `electron-builder --dir`, which creates an unpacked app directory in `dist/` for inspection. Plain `yarn pack` is a Yarn built-in that creates a `.tgz` of the project and takes precedence over this script, which explains the `*.tgz` entry in [.gitignore](.gitignore) and an early `quarter-v0.5.0.tgz` in the history
- `yarn dist`: run `npx build --x64 --macos --win --linux --c.extraMetadata.main=build/electron.js -p always` to build installers for all three platforms. The `-p always` flag tells electron-builder to publish the artifacts, so check your publish configuration before running it. See [Building and packaging](#building-and-packaging)

These scripts have not been re-run as part of writing this README.

----

## Features

The app is one page of tabs ([src/Tabs.js](src/Tabs.js)). The first eight tabs are the front page and tools; after that there is an entry tab (🖊️) and a viewing tab (📊) for each of the 12 record types.

### Record types

| Tab pair | Collection | What it records | Optional links |
| --- | --- | --- | --- |
| Expense | `expenses` | amount, payee | an A/P record |
| Revenue | `revenues` | amount, payer | an A/R record and an invoice |
| Clients | `clients` | client name, expected amount | a prospect |
| Prospects | `prospects` | prospect name, expected amount | none |
| Pitches | `pitches` | audience, company market cap | a prospect |
| Interactions | `interactions` | audience, estimated value added | a client |
| Timesheet | `timesheet` | stakeholder, hours worked, rate | a client |
| Tax | `taxes` | amount, rate, payee | none |
| A/P | `payables` | amount, creditor | none |
| Miles | `miles` | miles, embarkment, destination, round trip | a client |
| A/R | `receivables` | amount, debtor | a client |
| Invoices | `invoices` | amount, debtor | a client and an A/R record |

Every record also carries a date (defaulting to today), a description, notes and the current organization name. Section [Data model](#data-model) lists the exact field names.

- **Linked records.** The "optional links" are drop-down lists filled from the live database, for example the client picker in the timesheet form. The link is stored as the other record's `locator` value.
- **Newest first.** Each 📊 tab lists its collection as a table with the newest records at the top.
- **Timer.** The Timesheet form includes a start/stop timer. Stopping converts the elapsed seconds to hours and puts them in the hours field. A checkbox also creates an A/R record for `hours × rate`.
- **Invoice printout.** Each row of the Invoices 📊 tab has a **Print Invoice** button (inside a collapsed `<details>` element). It opens a modal ([react-modal](https://github.com/reactjs/react-modal)) showing a printable layout for that invoice, found by its `invoiceLocator` ([src/Invoiceprintout.js](src/Invoiceprintout.js)). There is no dedicated print or PDF button, so printing relies on the browser or the operating system. The notes field on the printout is editable inline ([react-x-editable](https://github.com/seanchas116/react-x-editable)), but no save handler is wired up, so those edits are not stored.

### Front page and tools

| Tab | What it does |
| --- | --- |
| **Front** | Splash page ([src/Splashpage.js](src/Splashpage.js)) describing the app, with a **Refresh Data** button that reloads the window |
| **Objectbrowser** | Type a JSON array, pick a database and collection name (defaults `seisdb` and `seis`), preview it and save it. Only the first element of the array is saved, as one record |
| **Viewdesk** | Enter a database name (default `seisdb`) and a collection name to browse its records as a recursive, spreadsheet-like view. It works on any collection, not only the 12 types |
| **Edit** | Viewdesk with an inline editor under every value: type a new value and press **update in DB**. The record is found by its `locator` |
| **Delete** | Viewdesk with a **delete from DB** button for each record; removes the whole record, found by its `locator` |
| **Notepad** | A single free-text scratch pad saved in browser local storage (`usernote`), separate from the database |
| **Scorecard** | Summary of revenue, expenses and "unadjusted income" (revenue minus expenses), plus an **All Data** tree for all 12 collections ([react-json-view](https://github.com/mac-s-g/react-json-view)). Use its copy control to export the data as JSON. See the note below |
| **Settings** | Organization name, version line, a short "dial-home" message, an About blurb and a support/credits section |

**About the Scorecard totals.** [src/Scorecard.js](src/Scorecard.js) also computes totals for payables, receivables, hours and miles, but the markup that displays them is commented out. Only revenue, expenses and unadjusted income are shown. Amounts are stored as the strings typed into the forms and converted with `Number()` when summed.

**About the organization name.** Settings stores the name in local storage under the key `org` (default `The Company`). Every form reads the name from the page and stamps it on the records it saves. It is a label, not an access boundary: the name is not used to filter what you see.

**About dial-home.** The Settings tab loads one document from a [Sanity](https://www.sanity.io/) project ([src/Dialhome.js](src/Dialhome.js)) and shows its `message` field, next to a hard-coded "current version" line. This is the only network request the app makes on its own. The request has no error handling, so it fails quietly when offline.

----

## Architecture

```
public/electron.js   Electron main process: 1280x860 window (min width 880) loading
                     http://localhost:3000 in development, build/index.html when packaged
src/index.js         React entry point, renders <App />
src/App.js           renders the tabs page (there is no router)
src/Tabs.js          @reach/tabs: front page, tools, and a form + chart tab per record type
src/<Type>form.js    form wrapper for a type (Expenseform, Clientsform ...)
src/<type>er.js      lower-case component holding the form logic (expenser, clienter, invoicer,
                     timer, miler ...); saves the record
src/<Type>chart.js   table of a type, built from <Type>chartrow.js rows
src/Scorecard.js, notepad.js, Settings.js, Splashpage.js, Dialhome.js
src/Desk.js, DeskEdit.js, DeskDelete.js, Objectbrowser.js
                     the data tools; they render Spreadsheet*.js recursive viewers
src/Edit2.js, Delete2.js
                     prop-driven editor and deleter embedded inside the spreadsheet viewers
src/*DataWildcard.js, rundblookup*.js, saveobjecttodatabase*.js
                     the data layer (see Internal APIs)
```

**Stack.** React 16 on Create React App (`react-scripts` 3.0.0), Electron 2 with electron-builder, [@reach/tabs](https://reach.tech/tabs) for navigation, LokiJS for storage, and a mix of UI libraries (Material UI, Evergreen, Grommet, smooth-ui, styled-components). Newer parts use React hooks (Scorecard, Dialhome); the older components are class-based. Several components inject their own `<style>` blocks instead of using shared CSS, although shared styles live in [src/App.css](src/App.css).

**Data layer.** Components call small helper modules in `src/` that open `new loki(...)` with `env: 'BROWSER'`. In a browser environment LokiJS then uses its local-storage adapter, so the whole database lives in the browser's or Electron's local storage. The accounting data is in a database called `seisdb`. The helpers pass the literal path `"__dirname/db/seisdb.json"` as the database name, which LokiJS uses as the storage key, so nothing is written to the `db/` folder (it only holds a placeholder). The helpers are synchronous in practice: the local-storage adapter calls back immediately, and the read helpers rely on that to return data.

**Electron shell.** [public/electron.js](public/electron.js) starts from a code template. It runs with `nodeIntegration: false` and `webSecurity: false`, hides the title bar, installs the React and Redux DevTools in development, and builds an application menu. The `open-external-window` and `load-page` IPC handlers are defined, but no preload script exposes IPC to the page, so the app does not use them. The Help menu entries still point to another project (GetStream Winds).

**Dev versus packaged data.** In development the page is served from `http://localhost:3000`, while the packaged app loads `file://` content. Browsers and Electron keep local storage per origin, so these are very likely separate databases. Treat each as its own store.

----

## Data model

Records are plain JSON objects inserted into the collections named above. When a record is saved the data layer adds:

- `locator`: a random integer from 1 to 10,000,000 that identifies the record. It is assigned at save time and replaces any value the form supplied. Uniqueness is not checked.
- `created_at_time`: `Date.now()` in milliseconds.

All records also have `date`, `description`, `notes` and `org`. The remaining fields per collection:

| Collection | Type-specific fields |
| --- | --- |
| `expenses` | `amount`, `payee`, `accountspayableid` |
| `revenues` | `amount`, `payer`, `accountsreceivableid`, `invoiceID` |
| `payables` | `amount`, `creditor` |
| `receivables` | `amount`, `debtor`, `clientID` |
| `invoices` | `amount`, `debtor`, `clientID`, `accountsreceivableid`, `invoiceLocator` (a second random ID used by the printout) |
| `taxes` | `amount`, `rate`, `payee` |
| `timesheet` | `timeWorked` (hours), `rate`, `stakeholder`, `clientID` |
| `miles` | `miles`, `embarkment`, `destination`, `roundtrip`, `clientID` |
| `clients` | `client`, `expectedAmount`, `prospectID` |
| `prospects` | `prospect`, `expectedAmount` |
| `pitches` | `audience`, `companyMarketCap`, `prospectID` |
| `interactions` | `audience`, `estimatedValueAdded`, `clientID` |

Records are read back as an array of `{ key, value }` entries (the [object-array-converter](https://www.npmjs.com/package/object-array-converter) format), where `value` is the stored record. The chart components rely on this shape.

----

## Internal APIs

Quarter has no HTTP API. The "API" is a handful of functions in `src/` that wrap LokiJS. All accounting code passes `'seisdb'` as the database, although the defaults in some helpers are `'accountsdb'`.

| Function | File | Purpose |
| --- | --- | --- |
| `saveobjecttodatabaseshallow([record], collection = 'notes', db = 'accountsdb')` | [saveobjecttodatabaseshallow.js](src/saveobjecttodatabaseshallow.js) | Inserts `record` (the first element of the array), creating the collection if needed, and adds `locator` and `created_at_time` |
| `rundblookup(collection, db = 'accountsdb')` | [rundblookup.js](src/rundblookup.js) | Returns all records as `{ key, value }` entries, creating an empty collection if it is missing |
| `rundblookupobjectApplicative(collection, db, invoiceLocator)` | [rundblookupobjectApplicative.js](src/rundblookupobjectApplicative.js) | Returns the one record whose `invoiceLocator` matches, or an empty object. Used by the invoice printout. (`rundblookupobject.js` is an unused variation) |
| `postDataWildcard(db, table, tuple, objval, objkey, newVal)` | [postDataWildcard.js](src/postDataWildcard.js) | Sets property `objkey` to `newVal` on the record with locator `tuple`, searching up to three levels of nesting. If no record matches it falls back to looser matching, first by locator alone and then by property value alone. Throws if the collection does not exist |
| `deleteDataWildcard(db, table, tuple)` | [deleteDataWildcard.js](src/deleteDataWildcard.js) | Removes the record whose `locator` equals `tuple`. The remaining parameters are ignored |
| `convertDate()` | [convert-date.js](src/convert-date.js) | Returns today's date as the default for the date inputs |

**Browser storage keys.** Besides the LokiJS database, the app writes only two keys to local storage: `org` (the organization name) and `usernote` (the notepad text).

----

## Building and packaging

The `build` block in [package.json](package.json) configures electron-builder (`appId` `com.danieljmckeown.quarter`, product name `Quarter`):

- **macOS:** `pkg`, `dmg` and `mas` (Mac App Store) targets, with entitlements and a provisioning profile referenced under `assets/`. That folder is not in this repository, so Mac App Store builds need those files supplied.
- **Windows:** NSIS installer.
- **Linux:** `snap` and `AppImage`.

The packaged app uses `public/electron.js` as its entry point. Because Create React App copies it to `build/electron.js`, the `dist` script overrides the entry with `--c.extraMetadata.main=build/electron.js`. The `electron-publisher-s3` dependency is a leftover from an attempt to upload builds to S3 (removed in commit `2080116`). A Bitbucket branch, `2019july28dist`, records a Mac-only variation of the build settings.

----

## History

Dates and versions below come from the git history and each project's `package.json`. The three repositories share no commits; code moved between them by copying.

### Timeline

- **April 2018: apple-picker begins.** The first commit (`3ae449b`, April 2 2018) is "based on NextJS + Koa". Through May it gains expense and revenue forms, the first `/api/1` routes and a JSON file database, then mileage, timesheet, payables and receivables in June.
- **July to August 2018: the feature burst.** About half of apple-picker's 183 commits land in these two months. Invoices, clients, prospects, pitches, interactions and taxes arrive. So do the timer, the invoice printout modal, the `locator` ID scheme (August 16), the Settings page and organization name, and the Desk record browser (August 17).
- **November 2018: server pre-fetching.** The server is refactored to load all 12 collections at startup through chained promises and to serve reads from those caches.
- **January to April 2019: editing and Seis components.** POST routes begin to replace GET writes, then the click-to-edit Desk, Edit and Objectbrowser pages arrive. A View component and the Delete component are imported from the author's Seis project (April 12).
- **April 25 to 26 2019: Quarter begins.** "an Electron implementation of the Objectbrowser" (`de674db`), built from a Create React App scaffold and the [dev.to article credited below](#credits-and-license). Its first versions call a separate API on port 3011 and add Spiral and Desk tabs. Quarter branding appears the same day (`fc45f08`) and is settled on April 26 (`4d22270`), replacing the longer name the app certificate used.
- **May 6 2019: Quarter 0.5.0.** Commit `e26f493` replaces the API calls with direct, in-browser LokiJS reads and writes.
- **May to July 2019: apple-picker 1.0.** Version 1.0.0 is tagged on May 3. A `withChart` higher-order component and `*chart2` pages follow (June 20 to July 10). The last code commit is July 10 2019, at version 1.0.6.
- **July 16 to 22 2019: Kiwi Knife.** The first commit (`81d321f`) is "based on Quarter 0.5.0". Over about a week it ports apple-picker's record types, adds drop-down links between records, and builds a front page of tabs, local click-to-edit and delete, and Settings. It ends at version 0.9.7.
- **July 22 2019: Quarter takes the code back.** Commit `e0947df` is "major update: import apple-picker accounting feature set via kiwi-knife project v0.9.7" and moves the version from 0.5.0 to 0.10.0. Compared with Kiwi Knife's final commit, 105 of the 116 matching files are byte-identical; the differences are rebranding, config files and a few components.
- **July 22 to August 11 2019: Quarter 0.10 to 0.11.3.** Early on July 22 it briefly adds `@reach/router` and React Router and a splash page, but by July 23 it moves all working features into tabs (`2697216`) and drops routing. After that:
  - July 23: deletion embedded in the viewer; the old zero-index record shape is removed.
  - July 24: a prop-driven `Edit2` editor and the changelog.
  - July 25 and 26: CSS cleanup, the splash page as the front tab, and Notepad replacing Spiral.
  - July 27: Scorecard totals. On July 28, a build-settings branch for Mac distribution.
  - August 10 and 11: Scorecard JSON export and "All Data", the Settings dial-home message, new icons, and 0.11.3 (`f3c6133`), the current version.

The in-app [changelog](changelog.md) covers versions 0.10.8 to 0.11.3. The change log in git is the only record for earlier versions.

### Version summary

| Project | First commit | Last code commit | Commits | Versions |
| --- | --- | --- | --- | --- |
| apple-picker | 2018-04-02 | 2019-07-10 | 183 (the last two are 2026 README updates) | 0.0.1 to 1.0.6 |
| Kiwi Knife | 2019-07-16 | 2019-07-22 | 38 (the last is a 2026 README update) | 0.5.1 to 0.9.7 |
| Quarter | 2019-04-25 | 2019-08-11 | 32 | 0.1.0 to 0.11.3 |

Source comments also trace the Desk, Edit, Delete and Objectbrowser components to the author's earlier Seis and mlBench projects. Those projects were not available to review here.

----

## Comparison with apple-picker and Kiwi Knife

Kiwi Knife is not a separate product. It was the intermediate step, and Quarter was built from it, so Quarter and Kiwi Knife are close relatives. [apple-picker](https://github.com/pacificpelican/apple-picker) is the original, and the one the other two diverged from the most.

### At a glance

| | [apple-picker](https://github.com/pacificpelican/apple-picker) | [Kiwi Knife](https://github.com/pacificpelican/kiwi-knife) | Quarter (this repo) |
| --- | --- | --- | --- |
| Era | April 2018 to July 2019 | July 16 to 22 2019 | April to August 2019 |
| Branding | 🍎🚜 "Apple Picker", from AltaRedwood.work | 🥝🔪 codename; calls itself Quarter | 🥝🔪 Quarter, from pacific IO |
| Kind of app | Web app (server and browser) | Desktop and browser, no server | Desktop and browser, no server |
| Framework | Next.js 5 (server-rendered pages) on a custom Koa server | Create React App 3 + Electron 2 | Same as Kiwi Knife |
| Data store | LokiJS file `db/accountsdb.json` on the server | LokiJS in browser storage (`seisdb`) | LokiJS in browser storage (`seisdb`) |
| Data access | `/api/1` HTTP routes (mostly GET, with data in the URL) | Direct function calls in the page | Same as Kiwi Knife |
| Navigation | One URL per Next.js page, linked from a header and help page | `@reach/router` routes plus a tab front page | Tabs only; no router |
| Record types | Same 12 | Same 12 | Same 12 |
| Edit and delete | Pages that call update and delete API routes | Pages (routed) that call local helpers | Tabs, with inline `Edit2`/`Delete2` in the viewer |
| Totals | Separate pages for revenue, expense, time and mileage | None | Scorecard: revenue, expenses, unadjusted income |
| Charts | Tables; a Plotly expense graph that cannot server-render; `withChart` pages | Tables | Tables |
| Export | None | None | JSON tree you can copy (Scorecard) |
| Notes | None | Spiral notes store and viewer | Notepad in local storage (Spiral no longer shown) |
| Settings | Org name saved in the DB and in local storage | Org name in local storage | Org name in local storage; adds a hosted message |
| Packaging | `next build`; run `node server.js` | electron-builder | electron-builder |
| Start script | Uses Unix-style `NODE_ENV=...`, not portable to Windows shells | Cross-platform (`cross-env`) | Cross-platform (`cross-env`) |
| License | No license file or field | ISC | ISC |
| Tests | None | CRA smoke test only | CRA smoke test only |

### What they share

All three use the same component vocabulary. There is a `<Type>form` wrapper over a lower-case logic component (`expenser`, `clienter`, `invoicer`, `timer`, `miler`, ...), a `<Type>chart` over `<Type>chartrow`, and common pieces such as `textframe`, `Headernav`, `Footernav`, `convert-date`, `Spreadsheet*`, `Desk`, `Edit`, `Delete` and `Objectbrowser`. They also share the 12 collection names, the `locator` ID scheme, the `{ key, value }` read format, the `org`/`date`/`description`/`notes` fields and several libraries (LokiJS, object-array-converter, react-modal, react-x-editable, Material UI, styled-components). Many Quarter screens still say "apple-picker" in their headings and comments.

Reuse is mostly copy-and-adapt rather than literal copy. Of the 81 file names that appear in both apple-picker's `pages/` and Quarter's `src/`, only 6 are byte-identical today. Of the 105 file names shared with Kiwi Knife, 42 are identical; the rest were changed in Quarter after the July 22 import.

### Where the architectures diverged

**1. Server versus no server.** This is the biggest fork. apple-picker is a client-server app: [server.js](https://github.com/pacificpelican/apple-picker/blob/master/server.js) is a Koa server that serves Next.js pages and about 40 `/api/1` routes, and it is the only thing that touches the database file. Kiwi Knife and Quarter removed the server entirely. The consequences:

- Data location: one shared file on a server in apple-picker; one private database per browser or Electron profile in Kiwi Knife and Quarter. apple-picker can in principle serve several users or devices; Quarter cannot.
- Backup: apple-picker's `db/accountsdb.json` can be copied; Quarter's data has to be exported (Scorecard) or copied out of local storage.
- Exposure: apple-picker has no authentication, so anyone who can reach the server can read and change the data. Quarter opens no listening port, but has no encryption or login of its own either, and runs Electron with `webSecurity` off.
- Deployment: apple-picker needs Node and a process to host; Quarter ships as an installable app.

**2. HTTP routes versus function calls.** The same operations exist in both designs; only the transport changed:

| Operation | apple-picker | Quarter |
| --- | --- | --- |
| List a type | `GET /api/1/get<type>/org/:org/limit/:limit` | `rundblookup(type, 'seisdb')` |
| Create | `GET` (and later `POST`) `/api/1/add<type>/...` with every field in the URL | `saveobjecttodatabaseshallow([record], type, 'seisdb')` |
| One invoice | `GET /api/1/getinvoice/org/:org/locator/:id` | `rundblookupobjectApplicative('invoices', 'seisdb', invoiceLocator)` |
| Generic browse | `GET /api/1/getdbdata/db/:db/object/:obj` | `rundblookup(collection, db)` |
| Edit a property | `GET`/`POST /api/1/updatedata/db/:db/object/:obj/...` | `postDataWildcard(...)` |
| Delete | `POST /api/1/deletedata/db/:db/object/:obj/tuple/:tuple` | `deleteDataWildcard(...)` |
| Organization | `GET /api/1/updateorg/...`, `/getorgs/...` | local storage key `org` |

Putting values in URL paths was a source of bugs in apple-picker: [its toDo.md](https://github.com/pacificpelican/apple-picker/blob/master/toDo.md) records that long or complex notes fields broke saves, and that the migration of writes from GET to POST was only half done. Function calls remove that class of problem.

**3. Reading data: server cache versus local reads.** From November 2018 apple-picker's server pre-loads all 12 collections into module-level variables and serves list routes from them, and several handlers reply before their database callbacks finish. The result is occasionally stale data, which the author worked around with extra fetches. Quarter reads local storage directly each time a component mounts. Its remaining weakness is of a different kind: all tabs mount at once, so newly saved data may not show until the window is refreshed (the splash page says so).

**4. Invoice lookup.** In apple-picker the `getinvoice` route returns `apiDataInv[0]`, the first cached invoice, regardless of the requested locator, so printouts can show the wrong invoice. Kiwi Knife added lookup by `invoiceLocator` (commit `372dc03`) and Quarter kept it, which makes Quarter's printout correct for a given record.

**5. Navigation and screens.** apple-picker leans on the framework: every component in `pages/` is also a URL (`/Simplewrite`, `/Simpleread`, `/Totals`, `/Desk`, `/Settings`, `/help`), linked from a header bar and a help page that lists the API. Kiwi Knife moved to a single-page app with `@reach/router` routes for the tools and a tab page for the forms. Quarter tried a router briefly, then put everything in tabs. As a result, Quarter's `Edit2` and `Delete2` are embedded in the viewer rather than reached through URLs, and some old `/Edit/...` and `/Delete/...` links are still emitted by the spreadsheet components with nothing to route them.

**6. Feature differences.**

- *apple-picker only:* the totals pages (revenue, expense, time, driving), the Plotly expense graph, `withChart` data views driven by API calls, the in-app help page that lists API routes, and organization records written to the database.
- *Kiwi Knife only:* routed Desk, Edit and Delete pages, and the Spiral notes store and viewer, which Quarter also contains as unused files.
- *Quarter only:* the splash/front tab, Scorecard with JSON export, Notepad, tabbed inline Edit and Delete, and the dial-home message. The About and support sections, the rebranding to "Quarter" and the macOS signing configuration were already in Kiwi Knife.

Because Quarter lost `withChart`, its twelve `*chart2` files import a module that does not exist in this repository. Nothing mounts them, but they would fail if imported.

**7. Tooling and platform.** apple-picker is Next 5 and React 16.3; Quarter is Create React App 3 with a React 16.8-era hooks API, and its `package.json` still lists `next` ^8.1 even though it is not a Next.js app. apple-picker's `start` script sets `NODE_ENV` in Unix style and fails unchanged on Windows; Quarter's scripts use `cross-env`. apple-picker has no license; Quarter and Kiwi Knife are ISC.

**8. Maintenance state.** apple-picker was developed over about 15 months. Kiwi Knife was built in a week, and Quarter in two short bursts (April 25 to May 6, then July 22 onward). The faster pace shows in Quarter as unfinished migration work: see the next section.

----

## Known limitations

- **Preview, not audited.** Do not rely on it for production financial data. There are no accounting tests; `src/App.test.js` is the stock Create React App smoke test and was not run for this README.
- **Local only.** Data lives in one browser or Electron profile, with no sync. The only export is copying the JSON from Scorecard. The only import is Objectbrowser, which saves one record at a time. Back up the data before clearing browser data or reinstalling.
- **Totals are partial.** See the Scorecard note above. "Unadjusted income" is revenue minus expenses; it is not an accounting-standard income figure.
- **Numbers are stored as text.** Form amounts are saved as typed and converted only when totalled. Nothing checks currency or duplicates.
- **IDs can collide.** A `locator` is a random number with no uniqueness check, and edits and deletes target it. The edit helper also falls back to looser matching, which could change the wrong record when a locator is missing.
- **Stale views.** All tabs mount once; use **Refresh()** or the splash page's **Refresh Data** after saving.
- **Timer.** The timer's interval is never cleared, so after stopping it the seconds counter keeps ticking.
- **Invoice notes.** Edits to the notes on a printout are on screen only.
- **Leftover code from the port.**
  - Settings' organization form still sends a request to an apple-picker route after saving the name. It fails because there is no server, but the name is already saved in local storage by then.
  - Unused files remain: `Spiral`, `Spiralviewer`, `Splash`, `Revenue`, `Time`, `Edit`/`Delete` variants and the `*chart2` files noted above.
  - Several components still import `next/link`.
  - A few forms still build apple-picker API URLs that are never sent.
- **Dependencies are from 2019.** Electron 2 and `react-scripts` 3.0.0 are long out of support, `evergreen-ui` is set to `latest`, and no upgrade has been attempted.
- **Electron settings.** The window runs with `webSecurity: false`, and the Help menu is template code that links to an unrelated project.

----

## Project layout

```
.
├── changelog.md            in-app changelog (0.10.8 to 0.11.3)
├── db/placeholder.json     placeholder only; the app does not write here
├── public/
│   ├── electron.js         Electron main process
│   └── index.html, manifest.json, favicon.ico, dm.png
├── src/                    React app (see Architecture)
└── package.json            scripts, dependencies and electron-builder config
```

----

## Credits and license

Quarter is released under the [ISC License](LICENSE).

----

[![danmckeownlogo](public/dm.png)](http://danmckeown.info)

----

You can view the [changelog.md](changelog.md) for an idea of how the app has changed

----

<aside id="quarter-app-logo-concept">
  <svg id="wedge" height="40" width="40" xmlns="http://www.w3.org/2000/svg">
    <circle cx="50" cy="50" r="50"/>
  </svg>
  <svg id="wedge" height="40" width="40" xmlns="http://www.w3.org/2000/svg">
    <circle cx="5" cy="50" r="50"/>
  </svg>
  <svg id="wedge" height="40" width="40" xmlns="http://www.w3.org/2000/svg">
    <circle cx="1" cy="65" r="50"/>
  </svg>
</aside>

----

The scaffold for project (`Quarter`) was built using info from an [article on dev.to](https://dev.to/nickparsons/takeaways-on-building-a-react-based-app-with-electron-1df2)

---

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).
