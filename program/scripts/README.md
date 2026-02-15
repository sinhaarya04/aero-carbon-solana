# Aero Token Initialization Script

This script creates a new Token-2022 mint with the transfer hook attached.

## Critical Order of Operations

The transaction **MUST** be built in this exact order:

1. **SystemProgram.createAccount**: Allocate space for the mint account
2. **createInitializeTransferHookInstruction**: Attach the transfer hook program
3. **createInitializeMintInstruction**: Initialize the mint

**Why?** Token-2022 requires the account to exist and have the transfer hook extension initialized BEFORE the mint can be initialized.

## Setup

```bash
# Install dependencies
npm install @solana/web3.js @solana/spl-token

# Update the TRANSFER_HOOK_PROGRAM_ID in initialize-token.ts
# with your deployed program ID

# Run the script
npm run initialize-token
# or
npx tsx initialize-token.ts
```

## What It Does

1. Generates a new payer keypair and requests 2 SOL airdrop (devnet)
2. Generates a new mint keypair for the token
3. Calculates required storage space for TransferHook extension
4. Creates the transaction in the correct order
5. Sends and confirms the transaction
6. Outputs the mint address and explorer link

## Important Notes

- **Transfer hooks can ONLY be attached at mint creation time**
- The script uses 6 decimals (USDC standard) - change if needed
- For production, load your actual wallet keypair instead of generating one
- Make sure your transfer hook program is deployed before running this

## After Running

Once successful, every transfer of this token will trigger your Rust transfer hook program, executing the carbon offset logic automatically.

