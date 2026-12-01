<div align="center">

# 🌱 Aero Carbon Token

### **Automatic Carbon Offsetting on Every Token Transfer**

[![Solana](https://img.shields.io/badge/Solana-Devnet-9945FF?style=for-the-badge&logo=solana&logoColor=white)](https://solana.com)
[![Anchor](https://img.shields.io/badge/Anchor-0.30.1-00D9FF?style=for-the-badge&logo=anchor&logoColor=white)](https://www.anchor-lang.com/)
[![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Python](https://img.shields.io/badge/Python-3.9+-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://python.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

**Token-2022 Transfer Hook System | Real-Time Carbon Retirement | Live Dashboard**

[🚀 Quick Start](#-quick-start) • [📖 Documentation](#-documentation) • [🏗️ Architecture](#️-architecture) • [💻 Development](#-development)

---

</div>

## ✨ Overview

**Aero** is a revolutionary carbon offsetting protocol built on Solana that **automatically retires carbon** on every token transfer. Using Token-2022 Transfer Hooks, Aero intercepts transfers, calculates micro-offsets, and tracks carbon retirement in real-time.

### 🎯 Key Features

- 🔥 **Automatic Carbon Offsetting** - 10% of every transfer goes to carbon retirement
- ⚡ **Real-Time Monitoring** - WebSocket-based blockchain event tracking
- 📊 **Live Dashboard** - Beautiful React interface showing carbon impact
- 🔐 **Wallet Integration** - Seamless Phantom & Solflare support
- 📈 **Burn Event History** - Complete audit trail of all carbon retirements
- 🚀 **Production Ready** - Deployed on Solana Devnet

---

## 📊 Current Status

<div align="center">

| Metric | Value |
|:------:|:-----:|
| **Program ID** | `TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa` |
| **Network** | Solana Devnet |
| **Total Carbon Retired** | **3.63+ tonnes CO₂e** 🌍 |
| **Status** | ✅ **Live & Processing** |

[🔍 View on Solana Explorer](https://explorer.solana.com/address/TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa?cluster=devnet)

</div>

---

## 🏗️ Architecture

Aero consists of **three integrated layers**:

### 1️⃣ **On-Chain Layer** (Rust/Anchor)
- **Token-2022 Transfer Hook** program
- Intercepts every token transfer
- Calculates 10% micro-offset automatically
- Emits events for off-chain tracking

### 2️⃣ **Off-Chain Layer** (Python)
- **WebSocket Indexer** - Real-time blockchain monitoring
- **Flask API Server** - RESTful endpoints for frontend
- **SQLite Database** - Local data aggregation

### 3️⃣ **Frontend Layer** (React/TypeScript)
- **Live Dashboard** - Real-time carbon statistics
- **Burn Feed** - Streaming list of retirement events
- **Wallet Integration** - Connect & interact with Solana wallets

```
┌─────────────────┐
│   User Transfer │
└────────┬────────┘
         │
         ▼
┌─────────────────────────┐
│  Token-2022 Transfer    │
│  Hook (Rust/Anchor)     │
│  • Calculates 10% offset│
│  • Logs "Aero Protocol:" │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Python Indexer         │
│  • WebSocket listener   │
│  • Detects burn events  │
│  • Updates database     │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  Flask API Server        │
│  • /api/stats           │
│  • /api/feed            │
└────────┬────────────────┘
         │
         ▼
┌─────────────────────────┐
│  React Dashboard         │
│  • Live statistics       │
│  • Burn event feed       │
└─────────────────────────┘
```

---

## 🚀 Quick Start

### Prerequisites

- **Rust** (latest stable) - [Install](https://www.rust-lang.org/tools/install)
- **Anchor** (v0.30.1) - [Install](https://www.anchor-lang.com/docs/installation)
- **Node.js** (v18+) - [Install](https://nodejs.org/)
- **Python** (v3.9+) - [Install](https://www.python.org/downloads/)
- **Solana CLI** - [Install](https://docs.solana.com/cli/install-solana-cli-tools)

### 1. Clone the Repository

```bash
git clone https://github.com/sinhaarya04/aero-carbon-solana.git
cd aero-carbon-solana
```

### 2. Deploy the Transfer Hook Program

```bash
cd program
anchor build
anchor deploy
# Update Program ID in lib.rs, scripts, and indexer after deployment
```

### 3. Initialize Your Token

```bash
cd scripts
npm install
npm run initialize-token
# Save the mint address from output
```

### 4. Start the Backend Services

```bash
# Terminal 1: Start the indexer
cd backend
pip install -r requirements.txt
python indexer.py

# Terminal 2: Start the API server
python api_server.py
# Server runs on http://localhost:5001
```

### 5. Start the Frontend

```bash
cd frontend
npm install
npm run dev
# Frontend runs on http://localhost:5173
```

---

## 📁 Project Structure

```
aero-carbon-solana/
├── 📄 README.md              # This file
├── 📄 SETUP.md                # Detailed setup guide
├── 📄 IMPLEMENTATION.md       # Architecture details
│
├── 📁 program/               # On-Chain Smart Contract
│   ├── lib.rs                # Transfer hook implementation
│   ├── anchor.test.ts        # Test suite
│   ├── client/               # Anchor client code
│   ├── migrations/           # Deployment scripts
│   └── scripts/              # Token initialization
│
├── 📁 backend/               # Off-Chain Services
│   ├── indexer.py            # Blockchain listener
│   ├── api_server.py         # Flask API (port 5001)
│   └── requirements.txt      # Python dependencies
│
└── 📁 frontend/              # React Dashboard
    ├── src/
    │   ├── components/       # UI components
    │   ├── pages/            # Page components
    │   └── hooks/            # Custom hooks
    └── package.json
```

---

## 🔧 Configuration

### Program ID

Update the Program ID in these files after deployment:
- `program/lib.rs` (line 6)
- `program/scripts/initialize-token.ts` (line 20)
- `backend/indexer.py` (line 9)
- `backend/api_server.py` (lines 32, 202)

### API Endpoints

| Endpoint | Description |
|:---------|:------------|
| `GET /api/stats` | Overall carbon statistics |
| `GET /api/feed` | Recent burn events (live feed) |
| `GET /api/impact` | Impact statistics |
| `GET /api/solana_status` | Solana connection status |
| `POST /api/trigger-mock-burn` | Demo only: inserts a mock 0.0125 t burn into the local SQLite DB and bumps the total |

---

## 🎯 How It Works

1. **User transfers tokens** → Token-2022 program calls transfer hook
2. **Transfer hook executes** → Calculates 10% offset, logs "Aero Protocol:" event
3. **Indexer detects log** → WebSocket catches the log message
4. **Database updated** → Inserts into `burn_history` table, updates `TOTAL_STATS`
5. **API serves data** → Frontend fetches from `/api/feed` and `/api/stats`
6. **Frontend displays** → Shows real-time burn events and totals

---

## 📈 Features

### ✅ Core Functionality
- [x] Token-2022 Transfer Hook implementation
- [x] Automatic 10% carbon offset calculation
- [x] Real-time WebSocket blockchain monitoring
- [x] SQLite database for event tracking
- [x] Flask API server with CORS support
- [x] React dashboard with live updates
- [x] Solana wallet integration (Phantom, Solflare)
- [x] Auto-reconnect on connection drops
- [x] Complete burn event history

### 🚧 Future Enhancements
- [ ] Dynamic swap ratios (currently hardcoded)
- [ ] cNFT evolution system
- [ ] Multi-chain support
- [ ] Governance token
- [ ] Staking rewards

---

## 🛠️ Development

### Building the Program

```bash
cd program
anchor build
```

### Running Tests

```bash
cd program
anchor test
```

### Testing Token Transfer

```bash
# Transfer tokens (triggers hook)
spl-token transfer <MINT_ADDRESS> 100 <DESTINATION_ADDRESS>

# Check indexer logs for burn detection
# Check API: curl http://localhost:5001/api/stats
```

---

## 📚 Documentation

- **[SETUP.md](./SETUP.md)** - Complete setup instructions
- **[IMPLEMENTATION.md](./IMPLEMENTATION.md)** - Architecture & design decisions
- **[program/scripts/README.md](./program/scripts/README.md)** - Token setup guide
- **[backend/README.md](./backend/README.md)** - Backend documentation
- **[frontend/SWAP_SETUP.md](./frontend/SWAP_SETUP.md)** - Configuring the Swap & Offset card (mint and destination addresses)
- **[frontend/INSTALL_SPL_TOKEN.md](./frontend/INSTALL_SPL_TOKEN.md)** - Troubleshooting the `@solana/spl-token` install

---

## 🔗 Resources

- [Token-2022 Transfer Hooks](https://spl.solana.com/token-2022/extensions/transfer-hooks) - Official SPL documentation
- [Anchor Framework](https://www.anchor-lang.com/) - Solana development framework
- [Solana Cookbook](https://solanacookbook.com/) - Solana development recipes
- [Solana Explorer](https://explorer.solana.com/) - Blockchain explorer

---

## 📝 Notes

- Transfer hooks can **only** be attached at mint initialization
- Accounts are read-only during hook execution (Token-2022 security feature)
- Swap ratio is hardcoded (1 USDC = 10 CARBON) for hackathon
- Database uses SQLite for fast development (production would use PostgreSQL)

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## 📄 License

This project is licensed under the MIT License.

---

<div align="center">

**Built with ❤️ for a sustainable future**

[⭐ Star this repo](https://github.com/sinhaarya04/aero-carbon-solana) • [🐛 Report Bug](https://github.com/sinhaarya04/aero-carbon-solana/issues) • [💡 Request Feature](https://github.com/sinhaarya04/aero-carbon-solana/issues)

**Program ID**: `TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa`  
**Network**: Solana Devnet

</div>
