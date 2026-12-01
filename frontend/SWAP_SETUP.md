# Swap Component Setup

## Required Dependencies

The Swap component requires `@solana/spl-token` to be installed:

```bash
cd frontend
npm install @solana/spl-token
```

## Configuration

### 1. Update Token Mint Address

In `src/components/SwapCard.tsx`, update the `AERO_TOKEN_MINT` constant with your actual Token-2022 mint address:

```typescript
// Replace this placeholder with your mint address from initialize-token.ts
const AERO_TOKEN_MINT = new PublicKey("YOUR_MINT_ADDRESS_HERE");
```

### 2. Update Destination Address

For testing, you can use:
- A burn address (dead wallet)
- Another wallet you control
- A swap pool address

Update the `destinationPubkey` in the `handleSwapAndOffset` function:

```typescript
const destinationPubkey = new PublicKey("YOUR_DESTINATION_ADDRESS_HERE");
```

## How It Works

1. User clicks "Swap & Offset" button
2. `handleSwapAndOffset` function is called
3. Creates a `transferChecked` transaction using `TOKEN_2022_PROGRAM_ID`
4. The Token-2022 program automatically calls the transfer hook
5. Transfer hook calculates 10% offset and logs "Aero Protocol:" event
6. Indexer detects the log and updates the database
7. Frontend shows success toast with transaction signature

## Testing

1. Make sure your wallet is connected
2. Ensure you have tokens in your associated token account
3. Enter an amount to swap
4. Click "Swap & Offset"
5. Approve the transaction in your wallet
6. Check the console for the transaction signature
7. Verify the indexer detects the burn event

