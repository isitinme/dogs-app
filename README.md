# Dogs App

Small React app that fetches random dog images from the Dog CEO API.

## Features

- Shows one main dog image.
- Shows a grid of selectable dog thumbnails.
- Lets users add the current main dog to favorites.
- Favorites are shown as removable breed-name tiles.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS

## Setup

```bash
npm i
```

## Development

```bash
npm run dev
```

## Configuration

The app uses Vite-defined constants with these defaults:

- `MAIN_DOG_AMOUNT=1`
- `THUMBS_DOG_AMOUNT=10`
- `FAVORITES_SIZE=5`

Override them from the shell when starting or building the app:

```bash
MAIN_DOG_AMOUNT=2 THUMBS_DOG_AMOUNT=8 FAVORITES_SIZE=10 npm run dev
```

## Production

```bash
npm run build
npm run preview
```

## Useful Scripts

```bash
npm run lint
```
