# Aero Carbon Token - Implementation Summary

## Overview

This implementation provides a complete Token-2022 Transfer Hook system for automatic carbon offsetting, consisting of three integrated layers.

## Architecture

### 1. On-Chain Layer: Rust/Anchor Transfer Hook

**Location**: `programs/aero-transfer-hook/src/lib.rs`

**Key Components**:

#### `initialize_extra_account_meta_list`
- Creates a PDA to store the list of extra accounts the hook needs
- Called once during token setup
- Seeds: `[b"extra-account-metas", mint]`

#### `transfer_hook`
- **Core Logic**: Intercepts every token transfer
- Calculates 10% micro-offset amount
- Validates the transfer
- Logs offset calculations for the indexer
- **Important**: All accounts are read-only during execution

#### `fallback`
- Handles native Token-2022 instruction routing
- Provides compatibility bridge between Token-2022 and Anchor

**Key Constants**:
- `SWAP_RATIO`: 1 USDC = 10 CARBON (hardcoded for hackathon)
- `OFFSET_PERCENTAGE`: 10% of each transfer goes to carbon retirement

**Limitations (Hackathon)**:
- Swap ratio is hardcoded (production would use dynamic AMM)
- Actual burn happens off-chain (accounts are read-only in hook)
- Simplified account validation

### 2. Token Configuration Script

**Location**: `scripts/initialize-token.ts`

**Functionality**:
- Creates a new Token-2022 mint
- Attaches the transfer hook program at initialization
- Configures mint with TransferHook extension
- Saves mint address to `.env.local`

**Critical Constraint**: Transfer hooks can ONLY be attached at mint creation time. You cannot add a hook to an existing token.

**Usage**:
```bash
cd scripts
npm install
npm run initialize-token
```

### 3. Off-Chain Layer: Python Indexer & cNFT Relayer

**Location**: `indexer/`

**Components**:

#### `indexer.py`
- Monitors Solana blockchain via WebSocket for transfer hook events
- Detects "Aero Protocol:" log messages from your program
- Inserts burn events into `burn_events` history table
- Updates `TOTAL_STATS` row for dashboard display
- Auto-reconnects on connection drops

#### `api_server.py`
- Flask API server serving data to frontend
- Endpoints: `/api/stats`, `/api/feed`, `/api/impact`, `/api/solana_status`
- Reads from SQLite database (`burn_events` and `user_impact` tables)
- Connects to Solana RPC for real-time wallet balance data

## Data Flow

1. **User transfers tokens** → Token-2022 calls transfer hook
2. **Transfer hook executes** → Calculates 10% offset, logs event
3. **Indexer detects transfer** → Parses transaction, stores in database
4. **Database aggregates** → Updates wallet totals
5. **Threshold crossed?** → cNFT upgrader evolves NFT
6. **Frontend reads** → Displays updated tier and stats

## File Structure

```
aero-carbon-terminal/
├── programs/
│   └── aero-transfer-hook/
│       ├── Cargo.toml
│       ├── Xargo.toml
│       └── src/
│           └── lib.rs              # Transfer hook program
├── scripts/
│   ├── initialize-token.ts        # Token setup script
│   ├── package.json
│   └── tsconfig.json
├── indexer/
│   ├── indexer.py                 # Blockchain monitor & event handler
│   ├── api_server.py              # Flask API server
│   ├── requirements.txt
│   └── README.md
├── Anchor.toml                     # Anchor configuration
├── SETUP.md                        # Setup instructions
└── IMPLEMENTATION.md               # This file
```

## Key Design Decisions

### Why Hardcoded Swap Ratio?
- Building a full AMM is a multi-month project
- Hackathon focus: Prove the transfer hook concept works
- Production would integrate with Raydium/Orca or build custom AMM

### Why Read-Only Hook?
- Token-2022 security model: Prevents malicious drains
- Accounts are locked during hook execution
- Actual burns happen in separate transaction
- Indexer handles the aggregation and burn coordination

### Why SQLite?
- Fast to set up for hackathon
- No external dependencies
- Easy to query and debug
- Production would use PostgreSQL or similar

### Why Python for Indexer?
- Rapid development for data pipelines
- Excellent async/await support
- Easy RPC integration
- Can be rewritten in Rust/Go for production

## Production Considerations

1. **Dynamic AMM**: Replace hardcoded ratio with real DEX integration
2. **On-Chain Burns**: Implement proper burn mechanism (separate instruction)
3. **Database**: Migrate to PostgreSQL with proper indexing
4. **Security**: Full audit of transfer hook logic
5. **cNFT Updates**: Use Metaplex Bubblegum SDK properly
6. **Monitoring**: Add proper logging, metrics, alerting
7. **Error Handling**: Robust retry logic and error recovery

## Testing Checklist

- [ ] Deploy transfer hook program to devnet
- [ ] Initialize carbon token with hook attached
- [ ] Transfer tokens and verify hook execution
- [ ] Check indexer detects and stores burn events
- [ ] Verify wallet totals aggregation
- [ ] Test cNFT evolution at threshold
- [ ] Verify frontend displays updated data

## Next Steps

1. Deploy to devnet and test end-to-end
2. Integrate frontend with indexer database
3. Add real Metaplex Bubblegum integration
4. Implement proper burn mechanism
5. Add comprehensive error handling
6. Write unit tests for critical paths

## Resources

- [Token-2022 Transfer Hooks](https://spl.solana.com/token-2022/extensions/transfer-hooks)
- [Anchor Framework Docs](https://www.anchor-lang.com/docs)
- [Metaplex Bubblegum](https://developers.metaplex.com/bubblegum)
- [Solana Cookbook](https://solanacookbook.com/)

