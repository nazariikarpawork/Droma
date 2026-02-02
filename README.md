# Droma — Coach Dashboard

Droma is a web dashboard for running coaches. Coaches build week-by-week training programs, record audio coaching cues, group them into collections and follow every client's progress in one place. Clients join a program with its code and train with the Droma mobile app.

Built with Next.js 14 (App Router), React 18, Redux Toolkit and SCSS modules.

> The screenshots below use mock data.

![Login](docs/screenshots/login.png)

## Features

### Overview
The home page shows how clients are training this week: top active clients, the number of workouts and new clients, the most popular programs and the latest sign-ups.

![Overview](docs/screenshots/home.png)

### Clients
All clients training on the coach's programs, with search and sorting.

![My clients](docs/screenshots/clients.png)

Each client has a page with training stats (months of training, completed workouts, average pace), their selected program and progress charts for today, this week, this month and this year.

![Client details](docs/screenshots/client-details.png)

### Programs
Programs are week-by-week plans. Each has a cover image, a goal and a join code that clients enter in the app.

![My programs](docs/screenshots/program.png)

In the program editor a coach adds weeks, writes the workout for each day, sets the intensity zone, marks sprint days and attaches audio tracks.

![Program details](docs/screenshots/program-details.png)

### Audio tracks
Coaching cues that play when a runner reaches a set distance, incline, cadence or pace. Each track is tagged with the pace and intensity it is meant for.

![Audio tracks](docs/screenshots/tracks.png)

### Collections
Groups of audio tracks that runners can pick up together.

![Collections](docs/screenshots/collections.png)

### Built-in coaching
The default AI coaching prompts that runners hear when they choose built-in coaching, or when no coach audio covers a moment of the run. A coach can replace any file and restore the original later.

![Built-in coaching](docs/screenshots/built-in-audio.png)

## Getting started

### Prerequisites

- Node.js 22 or newer
- npm

### Installation

```bash
git clone git@github.com:nazariikarpawork/Droma.git
cd Droma
npm install
```

### Configuration

The dashboard talks to the Droma backend API. By default it uses the production backend. To point it at a local or staging backend, set `NEXT_PUBLIC_API_URL`, for example in `.env.local`:

```bash
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Next.js inlines `NEXT_PUBLIC_*` variables at build time, so rebuild after you change it.

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the development server at http://localhost:3000 with hot reload. |
| `npm run build` | Builds the app for production into `.next`. |
| `npm run start` | Serves the production build. Run `npm run build` first. |
| `npm run lint` | Runs ESLint. |

## Project structure

```
src/
├── app/                 # Next.js App Router pages
│   ├── (auth)/          # Auth guard for signed-in pages
│   ├── (components)/    # Shared UI components
│   ├── (layout)/        # Header and sidebar
│   ├── (styles)/        # Global styles, design tokens, chart theme
│   ├── login/ register/ forgot/   # Authentication flows
│   ├── clients/         # Client list and client details
│   ├── program/         # Program list and program editor
│   ├── tracks/          # Audio tracks
│   ├── collections/     # Audio collections
│   └── built-in-audio/  # Built-in coaching prompts
├── redux/               # Redux Toolkit slices, one per domain, and API config
└── helpers/             # Shared helper functions
public/                  # Static assets: icons, logo, images
docs/screenshots/        # README screenshots
```

## Tech stack

- [Next.js 14](https://nextjs.org/) and React 18
- [Redux Toolkit](https://redux-toolkit.js.org/) and React Redux for state and API calls
- [Formik](https://formik.org/) and [Yup](https://github.com/jquense/yup) for forms and validation
- [Chart.js](https://www.chartjs.org/) with react-chartjs-2 for progress charts
- react-select, react-modal, react-loader-spinner for UI
- SCSS modules for styling
- TypeScript, ESLint
