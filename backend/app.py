from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()  # Load .env file

app = Flask(__name__)
CORS(app)

# Load key from environment variable
GROQ_API_KEY = os.getenv("GROQ_API_KEY")

GROQ_URL = "https://api.groq.com/openai/v1/chat/completions"

@app.route("/chat", methods=["POST"])
def chat():
    user_msg = request.json.get("message", "")

    payload = {
        "model": "llama-3.1-8b-instant",
        "messages": [
            {"role": "user", "content": user_msg}
        ]
    }

    try:
        response = requests.post(
            GROQ_URL,
            json=payload,
            headers={
                "Content-Type": "application/json",
                "Authorization": f"Bearer {GROQ_API_KEY}"
            }
        )

        data = response.json()
        print("\n🔵 GROQ API raw response:", data)

        bot_reply = data["choices"][0]["message"]["content"]
        return jsonify({"reply": bot_reply})

    except Exception as e:
        print("❌ ERROR:", e)
        return jsonify({"reply": "Sorry, I couldn’t generate a reply."})

if __name__ == "__main__":
    app.run(port=5000, debug=True)
