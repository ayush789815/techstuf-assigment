# Pokemon Data Explorer

A Next.js technical assessment project for browsing Pokemon, searching the PokeAPI dataset, and viewing type-based detail tabs for each selected Pokemon.

## Tech Stack

- Next.js 14.2.35
- React 18
- Tailwind CSS 3.4.19
- PostCSS + Autoprefixer
- PokeAPI

## Run Locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Verification

```bash
npm run lint
npm run build
```

## Project Structure

```text
app/
  components/
    PokePage.js
    PokemonTable.js
    Pagination.js
    SearchBar.js
    PokemonDetails.js
  poke/
    loading.js
    page.js
  globals.css
  layout.js
  page.js
```

## Architecture Overview

- `PokePage.js` is the page container and owns API calls, pagination state, search state, selected Pokemon state, and type-tab state.
- `PokemonTable.js` renders the list table plus loading and error states.
- `Pagination.js` handles Previous/Next buttons, page-number buttons, ellipsis, and explicit `Page X of Y` text.
- `SearchBar.js` contains the reusable search input UI.
- `PokemonDetails.js` renders the selected Pokemon card, type tabs, type metrics, and base stats.

## API Integration

The app uses three main API flows:

- `GET https://pokeapi.co/api/v2/pokemon?limit=20&offset=...`
  - Used for Level 1 pagination.
- `GET https://pokeapi.co/api/v2/pokemon/{id or name}`
  - Fetched from the clicked Pokemon row URL to populate the details panel.
- `GET https://pokeapi.co/api/v2/type/{typeName}`
  - Fetched when a type tab is selected so each tab shows meaningful, type-specific data.

## Assessment Mapping

### Level 1: Pokemon Table with Pagination

- `/poke` route implemented
- Sr. Number and Pokemon name columns shown
- Previous/Next controls implemented
- Total page count shown as `Page X of Y`
- Data fetched page-by-page using `limit` and `offset`

### Level 2: Interactive Pokemon Details

- Clicking a Pokemon fetches its individual detail response
- Type tabs are rendered from `pokemonDetails.types`
- Clicking a tab fetches the selected type endpoint
- Each type tab displays:
  - `Game Indices` from `typeData.game_indices.length`
  - `Total Moves` from `typeData.moves.length`

### Level 3: Enhanced User Experience

- Loading states for the list, details panel, and type-tab metrics
- Error handling for list fetches, search-list fetches, details fetches, and type fetches
- Empty-state handling for search results
- Search across the full Pokemon list
- Selection-state handling and request race protection

## Key Decisions

- The list endpoint is kept paginated for performance.
- Search loads the full Pokemon name list once and filters client-side for fast lookup.
- Pokemon details always come from the clicked Pokemon URL so the details panel uses the richer response.
- Type tabs use a second endpoint because the Pokemon detail payload does not provide tab-specific metric counts by itself.
- Details requests are protected against race conditions so a slower earlier click cannot overwrite a newer selection.

## Known Limitations

- Search is client-side after the full name list is loaded.
- Type-fetch failures currently fall back to an empty metric area instead of a dedicated retry card.

## Manual Test Checklist

- Open `/poke`
- Navigate between pages and verify `Page X of Y`
- Search for a Pokemon outside page 1
- Click a Pokemon and verify type tabs appear
- Switch tabs and verify the metrics update
- Disconnect the network and confirm error states appear
- Search for a missing term and verify the empty state
