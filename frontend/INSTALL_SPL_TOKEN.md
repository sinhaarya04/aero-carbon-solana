# Quick Fix: Install @solana/spl-token

The Swap button requires the `@solana/spl-token` package to work. It is listed in
`frontend/package.json`, so a normal `npm install` in `frontend/` covers it; the steps below
are for an existing checkout that was installed before it was added.

## Install the Package

```bash
cd frontend
npm install @solana/spl-token
```

## Restart Dev Server

After installing, restart your Vite dev server:

```bash
npm run dev
```

## Verify Installation

Check that the package is in `package.json`:

```json
"@solana/spl-token": "^0.4.x"
```

## Test the Button

1. Open browser console (F12)
2. Click "Swap & Offset" button
3. You should see console logs:
   - "🔘 Button clicked!"
   - "🚀 Starting Aero Swap & Offset..."
   - Transaction details

If you see "❌ @solana/spl-token not installed", the package didn't install correctly.

