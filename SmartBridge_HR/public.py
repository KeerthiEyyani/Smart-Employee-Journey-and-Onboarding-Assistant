import subprocess
import threading
import time
import requests
import webbrowser
import os
import signal

# -----------------------------
# Start Flask Server
# -----------------------------

def run_flask():
    subprocess.run(["python", "app.py"])

# Start Flask in a separate thread
flask_thread = threading.Thread(target=run_flask)
flask_thread.daemon = True
flask_thread.start()

print("🚀 Starting Flask Server...")
time.sleep(5)

# -----------------------------
# Start Ngrok Tunnel
# -----------------------------

print("🌍 Starting Ngrok Tunnel...")

ngrok = subprocess.Popen(
    ["ngrok", "http", "5000"],
    stdout=subprocess.DEVNULL,
    stderr=subprocess.DEVNULL
)

time.sleep(5)

# -----------------------------
# Fetch Public URL
# -----------------------------

try:

    response = requests.get("http://127.0.0.1:4040/api/tunnels")

    tunnels = response.json()["tunnels"]

    public_url = tunnels[0]["public_url"]

    print("\n========================================")
    print("✅ Public URL")
    print(public_url)
    print("========================================\n")

    webbrowser.open(public_url)

except Exception as e:

    print("❌ Failed to fetch Ngrok URL")
    print(e)

# -----------------------------
# Keep Running
# -----------------------------

try:

    while True:
        time.sleep(1)

except KeyboardInterrupt:

    print("\nStopping Application...")

    ngrok.terminate()

    print("Application Closed Successfully.")s