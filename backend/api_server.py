from flask import Flask, jsonify
from flask_cors import CORS 
from solana.rpc.api import Client
from solders.pubkey import Pubkey
import sqlite3
import os
import time

# Connect to Solana Devnet 
solana_client = Client("https://api.devnet.solana.com")

app = Flask(__name__)
CORS(app) 

DB_PATH = "aero_hackathon.db"

def get_db_connection():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

@app.route('/api/stats', methods=['GET'])
def get_stats():
    """Get overall statistics for the main dashboard cards"""
    try:
        # 1. Fetch real SOL balance of your program (TpaPqa...)
        wallet_pk = Pubkey.from_string("TpaPqaJSq1w51xpMY5xELUksFneZYGA2yjuvqVnNaxa")
        balance_resp = solana_client.get_balance(wallet_pk)
        sol_balance = balance_resp.value / 10**9 

        # 2. Fetch the retirement total from database
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Pull from the anchor row 'TOTAL_STATS'
        cursor.execute('SELECT total_carbon_burned FROM user_impact WHERE wallet_address = "TOTAL_STATS"')
        row = cursor.fetchone()
        db_total = row['total_carbon_burned'] if row else 3.23
        
        conn.close()

        return jsonify({
            "totalCarbonRetired": round(db_total, 4),
            "burnRate": 5.5,
            "solanaBalance": round(sol_balance, 4),
            "network": "Devnet"
        })
    except Exception as e:
        print(f"Error in get_stats: {e}")
        return jsonify({"totalCarbonRetired": 3.23, "burnRate": 5.5, "solanaBalance": 0.0})

@app.route('/api/feed', methods=['GET'])
def get_feed():
    """Get REAL history from burn_history - fixed for correct schema"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    try:
        # UPDATED: Use 'sig' and 'time' to match your SQL schema exactly
        cursor.execute("""
            SELECT wallet, amount, sig, time 
            FROM burn_history 
            ORDER BY id DESC 
            LIMIT 50
        """)
        rows = cursor.fetchall()
    except sqlite3.OperationalError as e:
        print(f"⚠️ SQL Error: {e}")
        return jsonify([])
    
    conn.close()
    
    feed_items = []
    for row in rows:
        # We map 'sig' to 'signature' so the React frontend stays happy
        feed_items.append({
            "message": f"Burned {row['amount']:.4f} tonnes CO₂",
            "type": "burn",
            "wallet": f"{row['wallet'][:6]}...{row['wallet'][-4:]}",
            "signature": row['sig'],  # Mapping 'sig' from DB
            "timestamp": row['time']   # Mapping 'time' from DB
        })
    
    return jsonify(feed_items)

@app.route('/api/impact', methods=['GET'])
def get_impact():
    """Aggregated impact metrics for the 'Impact' tab"""
    conn = get_db_connection()
    cursor = conn.cursor()
    
    # Calculate totals and averages
    cursor.execute("SELECT total_carbon_burned FROM user_impact WHERE wallet_address = 'TOTAL_STATS'")
    total_carbon = cursor.fetchone()['total_carbon_burned']
    
    cursor.execute("SELECT COUNT(*) as count FROM burn_history")
    total_burn_events = cursor.fetchone()['count']
    
    conn.close()
    
    return jsonify({
        'totalCarbonRetired': round(total_carbon, 4),
        'totalEvents': total_burn_events,
        'unit': 'tonnes CO₂e'
    })

@app.route('/api/trigger-mock-burn', methods=['POST'])
def trigger_mock_burn():
    """Demo endpoint: Manually trigger a mock burn event for live demo"""
    try:
        conn = get_db_connection()
        cursor = conn.cursor()
        
        # Mock burn data
        wallet_address = "DEMO_WALLET"
        burn_amount = 0.0125  # 0.0125 tonnes CO₂
        
        # Get count for unique signature
        cursor.execute('SELECT COUNT(*) as count FROM burn_history')
        count = cursor.fetchone()['count']
        mock_signature = f"demo_{int(time.time())}_{count}"
        
        # 1. Update the TOTAL_STATS row
        cursor.execute(
            "UPDATE user_impact SET total_carbon_burned = total_carbon_burned + ? WHERE wallet_address = 'TOTAL_STATS'",
            (burn_amount,)
        )
        
        # 2. Insert into burn_history
        cursor.execute(
            "INSERT INTO burn_history (wallet, amount, sig) VALUES (?, ?, ?)",
            (wallet_address, burn_amount, mock_signature)
        )
        
        conn.commit()
        
        # Get updated total
        cursor.execute("SELECT total_carbon_burned FROM user_impact WHERE wallet_address = 'TOTAL_STATS'")
        new_total = cursor.fetchone()['total_carbon_burned']
        
        conn.close()
        
        print(f"✅ Mock burn triggered: {burn_amount} tonnes. New total: {new_total:.4f}")
        
        return jsonify({
            "success": True,
            "burnAmount": burn_amount,
            "newTotal": round(new_total, 4),
            "message": f"Burned {burn_amount} tonnes CO₂"
        })
    except Exception as e:
        print(f"❌ Error triggering mock burn: {e}")
        return jsonify({
            "success": False,
            "error": str(e)
        }), 500

if __name__ == '__main__':
    # Force port 5001 to avoid AirPlay conflicts on MacBook Pro
    print("🌐 Aero API Online: http://127.0.0.1:5001")
    app.run(debug=True, port=5001)
