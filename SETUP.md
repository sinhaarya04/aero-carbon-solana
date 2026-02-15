# Aero Carbon Token - Complete Setup Guide

This guide will walk you through setting up all three layers of the Aero Carbon Token system.

## Architecture Overview

1. **On-Chain Layer**: Rust/Anchor Transfer Hook Program
2. **Token Configuration**: TypeScript script to initialize Token-2022 mint
3. **Off-Chain Layer**: Python indexer for burn tracking and cNFT evolution

## Prerequisites

- **Rust** (latest stable) - [Install Rust](https://www.rust-lang.org/tools/install)
- **Anchor** (v0.30.1) - [Install Anchor](https://www.anchor-lang.com/docs/installation)
- **Node.js** (v18+) - [Install Node.js](https://nodejs.org/)
- **Python** (v3.9+) - [Install Python](https://www.python.org/downloads/)
- **Solana CLI** - [Install Solana](https://docs.solana.com/cli/install-solana-cli-tools)

## Step 1: Setup Solana Wallet

```bash
# Generate a new keypair (if you don't have one)
solana-keygen new

# Set to devnet
solana config set --url devnet

# Airdrop SOL for testing
solana airdrop 2
```

## Step 2: Build and Deploy the Transfer Hook Program

```bash
# Navigate to the program directory
cd programs/aero-transfer-hook

# Build the program
anchor build

# Deploy to devnet
anchor deploy

# Note the program ID from the output
# Update Anchor.toml and lib.rs with your actual program ID
```

**Important**: After deployment, update the `declare_id!()` macro in `lib.rs` and the program ID in `Anchor.toml` with your actual deployed program ID.

## Step 3: Initialize the Carbon Token

```bash
# Navigate to scripts directory
cd scripts

# Install dependencies
npm install

# Set your RPC URL (optional, defaults to devnet)
export SOLANA_RPC_URL=https://api.devnet.solana.com

# Run the initialization script
npm run initialize-token
```

This will:
- Create a new Token-2022 mint
- Attach the transfer hook to the mint
- Save the mint address to `.env.local`

**Critical**: Transfer hooks can ONLY be attached at mint initialization time. You cannot add a hook to an existing token.

## Step 4: Setup the Python Indexer

```bash
# Navigate to indexer directory
cd indexer

# Create virtual environment (recommended)
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cat > .env << EOF
CARBON_TOKEN_MINT=<your_mint_address_from_step_3>
BURN_ADDRESS=<your_burn_address_pda>
SOLANA_RPC_URL=https://api.devnet.solana.com
SOLANA_KEYPAIR_PATH=~/.config/solana/id.json
EOF

# Run the indexer
python indexer.py
```

The indexer will:
- Monitor the blockchain for burn transactions
- Track carbon retirements per wallet in SQLite
- Automatically evolve cNFTs when thresholds are crossed

## Step 5: Test the System

### Test Token Transfer

```bash
# Create a test token account
spl-token create-account <YOUR_MINT_ADDRESS>

# Transfer some tokens (this will trigger the transfer hook)
spl-token transfer <YOUR_MINT_ADDRESS> 100 <DESTINATION_ADDRESS>
```

Check the indexer logs to see the transfer hook being invoked and the burn event being recorded.

### Verify Database

```bash
# The indexer creates a SQLite database
sqlite3 indexer/carbon_indexer.db

# Query top retirers
SELECT * FROM wallet_totals ORDER BY total_carbon_retired DESC LIMIT 10;

# Query recent burns
SELECT * FROM burn_events ORDER BY timestamp DESC LIMIT 10;
```

## Development Notes

### Transfer Hook Limitations

- All accounts are **read-only** during hook execution
- You cannot modify token balances directly in the hook
- The actual burn/swap must happen in a separate transaction
- For the hackathon, we're calculating and logging - the indexer handles the tracking

### Swap Ratio

The swap ratio is hardcoded as `1 USDC = 10 CARBON` for hackathon purposes. In production:
- Implement a dynamic AMM
- Or integrate with an existing DEX (Raydium, Orca, etc.)
- Use a price oracle for real-time rates

### cNFT Evolution

The cNFT evolution uses Metaplex Bubblegum. For the hackathon:
- Evolution is simulated/logged
- In production, you'd use the Bubblegum SDK to update metadata
- The frontend reads the tier from the database/on-chain data

## Troubleshooting

### "Program ID mismatch"
- Update `declare_id!()` in `lib.rs` with your deployed program ID
- Update `Anchor.toml` with the same program ID

### "Transfer hook not found"
- Make sure you initialized the token with the transfer hook attached
- Verify the mint has the TransferHook extension enabled

### "Indexer not detecting burns"
- Check that `BURN_ADDRESS` is set correctly in `.env`
- Verify the RPC endpoint is accessible
- Check that transactions are actually going to the burn address

### "Anchor build fails"
- Make sure you have Rust and Anchor installed correctly
- Try `anchor clean` then `anchor build` again
- Check that your Anchor version matches (v0.30.1)

## Next Steps

1. **Frontend Integration**: Connect the React frontend to read from the indexer database
2. **Real DEX Integration**: Replace hardcoded swap ratio with actual DEX calls
3. **cNFT Metadata**: Implement actual Metaplex Bubblegum metadata updates
4. **Production Deployment**: Deploy to mainnet with proper security audits

## Resources

- [Token-2022 Documentation](https://spl.solana.com/token-2022)
- [Anchor Framework](https://www.anchor-lang.com/)
- [Metaplex Bubblegum](https://developers.metaplex.com/bubblegum/overview)
- [Solana Cookbook](https://solanacookbook.com/)

