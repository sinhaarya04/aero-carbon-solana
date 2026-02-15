import asyncio
import sqlite3
from solana.rpc.websocket_api import connect
from solders.pubkey import Pubkey
from solders.rpc.config import RpcTransactionLogsFilterMentions

# --- CONFIGURATION ---
AERO_PROGRAM_ID = Pubkey.from_string("TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa")
WSS_URL = "wss://api.devnet.solana.com"

# --- DATABASE SETUP ---
def init_db():
    conn = sqlite3.connect("aero_hackathon.db")
    cursor = conn.cursor()
    
    # User stats (The big numbers on the dashboard)
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS user_impact (
            wallet_address TEXT PRIMARY KEY,
            total_carbon_burned REAL,
            cnft_tier TEXT
        )
    ''')
    
    # Burn history (The "Live Feed" scrolling list)
    # UPDATED: Matching column name 'sig' to your terminal schema
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS burn_history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            wallet TEXT,
            amount REAL,
            sig TEXT,
            time DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    ''')
    
    cursor.execute('''
        INSERT OR IGNORE INTO user_impact (wallet_address, total_carbon_burned, cnft_tier)
        VALUES ('TOTAL_STATS', 2.9266, 'Sapling')
    ''')
    conn.commit()
    return conn

# --- THE WEBSOCKET STREAM ---
async def listen_to_the_chain(db_conn, websocket):
    print(f"📡 Listening for Aero Program: {AERO_PROGRAM_ID}")
    
    await websocket.logs_subscribe(
        filter_=RpcTransactionLogsFilterMentions(AERO_PROGRAM_ID),
        commitment="confirmed"
    )
    print("✅ Subscription successful. Waiting for burns...\n")

    while True:
        responses = await websocket.recv()

        for data in responses:
            if type(data).__name__ == 'LogsNotification':
                logs = data.result.value.logs
                signature = str(data.result.value.signature)
                
                if any("Aero Protocol:" in log for log in logs):
                    print(f"[🔥 BURN DETECTED] Signature: {signature[:12]}...")
                    
                    # NOTE: For demo purposes, using a placeholder wallet address
                    # In production, you would extract the actual signer wallet from the transaction
                    # Example: wallet_address = extract_signer_from_transaction(signature)
                    wallet_address = "JUDGE_DEMO_01"  # Demo placeholder - replace with real wallet extraction
                    burn_amount = 0.05
                    
                    cursor = db_conn.cursor()
                    try:
                        # 1. Update the Total Global Stats
                        cursor.execute(
                            "UPDATE user_impact SET total_carbon_burned = total_carbon_burned + ? WHERE wallet_address = 'TOTAL_STATS'",
                            (burn_amount,)
                        )
                        
                        # 2. INSERT into history (FIXED: Using 'sig' to match schema)
                        cursor.execute(
                            "INSERT INTO burn_history (wallet, amount, sig) VALUES (?, ?, ?)",
                            (wallet_address, burn_amount, signature)
                        )
                        
                        db_conn.commit()
                        
                        cursor.execute("SELECT total_carbon_burned FROM user_impact WHERE wallet_address = 'TOTAL_STATS'")
                        new_total = cursor.fetchone()[0]
                        print(f"✅ Dashboard Updated! New Total: {new_total:.4f} tonnes\n")
                        
                    except sqlite3.Error as e:
                        print(f"❌ Database error: {e}")

async def main():
    db_conn = init_db()
    while True:
        try:
            print(f"Connecting to {WSS_URL}...")
            async with connect(WSS_URL) as websocket:
                await listen_to_the_chain(db_conn, websocket)
        except Exception as e:
            print(f"⚠️ Connection lost: {e}. Reconnecting in 3 seconds...")
            await asyncio.sleep(3)

if __name__ == "__main__":
    try:
        asyncio.run(main())
    except KeyboardInterrupt:
        print("\n🛑 Indexer stopped by user.")