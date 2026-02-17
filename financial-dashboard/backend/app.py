from flask import Flask, jsonify
from flask_socketio import SocketIO
from flask_cors import CORS   # <-- ADD THIS
import random
import time
from threading import Thread

app = Flask(__name__)

# Enable CORS for ALL routes
CORS(app, origins=["http://localhost:3000"])

socketio = SocketIO(app, cors_allowed_origins="*")

transactions = [
    {"date": "2026-01-01", "amount": 3000}
]

def generate_data():
    while True:
        time.sleep(3)
        new_amount = random.randint(2800, 3300)
        new_data = {
            "date": time.strftime("%Y-%m-%d %H:%M:%S"),
            "amount": new_amount
        }
        transactions.append(new_data)
        socketio.emit("new_transaction", new_data)

@app.route("/api/data")
def get_data():
    return jsonify(transactions)

if __name__ == "__main__":
    thread = Thread(target=generate_data)
    thread.daemon = True
    thread.start()
    socketio.run(app, debug=True)
