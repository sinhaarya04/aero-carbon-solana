# Aero Carbon Indexer

Real-time blockchain monitor that tracks carbon burns and triggers cNFT evolutions.

## Features

- **WebSocket Streaming**: Real-time transaction monitoring via Solana WebSocket API
- **Log Filtering**: Listens for specific "Aero: Micro-burn successful" messages from the transfer hook
- **SQLite Database**: Fast local storage for hackathon weekend
- **cNFT Evolution**: Automatically triggers tier upgrades when thresholds are crossed

## Setup

```bash
# Install dependencies
pip install solana solders websockets aiohttp

# Update AERO_PROGRAM_ID in indexer.py with your deployed program ID

# Run the indexer
python indexer.py
```

## How It Works

1. **WebSocket Connection**: Connects to Solana Devnet WebSocket endpoint
2. **Log Subscription**: Subscribes to all logs mentioning your transfer hook program
3. **Event Detection**: Filters for "Aero: Micro-burn successful" log messages
4. **Database Update**: Tracks total carbon burned per wallet
5. **Evolution Trigger**: When a wallet crosses 1.0 tonnes, evolves cNFT from Seedling → Sapling

## Database Schema

```sql
CREATE TABLE user_impact (
    wallet_address TEXT PRIMARY KEY,
    total_carbon_burned REAL,
    cnft_tier TEXT
)
```

## Evolution Tiers

- **Seedling**: 0 tonnes (starting tier)
- **Sapling**: 1.0 tonne threshold
- **Tree**: 10 tonnes (TODO)
- **Forest**: 100 tonnes (TODO)
- **Ecosystem**: 1000 tonnes (TODO)

## Hackathon Notes

- Uses mock wallet/amount parsing for speed
- In production, you'd fetch the full transaction to extract real wallet and amount
- cNFT evolution is logged to console (Metaplex API integration TODO)
- Database is local SQLite (production would use PostgreSQL)

## Production Improvements

1. **Real Transaction Parsing**: Fetch full transaction by signature to get actual wallet/amount
2. **Metaplex Integration**: Call Bubblegum API to update cNFT metadata
3. **Error Handling**: Add retry logic and error recovery
4. **Database**: Migrate to PostgreSQL with proper indexing
5. **Monitoring**: Add logging, metrics, and alerting

## Usage

```bash
# Start the indexer
python indexer.py

# The indexer will:
# - Connect to Solana WebSocket
# - Listen for transfer hook events
# - Update database in real-time
# - Trigger cNFT evolutions automatically
```

## Output Example

```
Connecting to Solana Devnet stream: wss://api.devnet.solana.com
Listening for tick data from Aero Program: Aero111111111111111111111111111111111111111
Subscription successful. Waiting for micro-burns...

[🔥 BURN DETECTED] Transaction: 5KJp9...
   Updated DB. 7xKpR9...3fRmQz now has 0.0015 tonnes retired.

[🚀 AERO EVENT] Triggering cNFT Evolution for 7xKpR9...3fRmQz!
   Moving from Seedling to the next tier. Total burned: 1.0015 tonnes.
```
