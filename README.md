**AI SUPPORT BOT – INTELLIGENT CUSTOMER SUPPORT ASSISTANT**

AI Support Bot is a conversational assistant that provides automated responses using advanced LLMs. It uses a React frontend, a Flask backend, and the Groq LLaMA 3 API to deliver fast, accurate, and context-aware replies.

**HOW IT WORKS**

1. User enters a message in the frontend UI.

2. The message is sent to the Flask backend using the /chat API.

3. Backend sends the message to the Groq LLaMA 3 model.

4. The model generates an intelligent response.

5. Backend returns the final reply as JSON.

6. Frontend displays the message in a professional chat layout.

---

**PROJECT STRUCTURE**

ai-support-bot/
│── backend/
│ ├── app.py
│ ├── requirements.txt
│ └── .env
│
│── frontend/
│ ├── src/
│ │ ├── App.jsx
│ │ ├── index.css
│ │ └── main.jsx
│ ├── package.json
│ └── vite.config.js
│
│── README.txt

---

**BACKEND SETUP (FLASK + GROQ API)**

Open terminal and go to backend folder:
cd backend

Create and activate virtual environment:
python -m venv .venv
.venv\Scripts\activate

Install required packages:
pip install -r requirements.txt

Create a .env file inside backend folder and add:
GROQ_API_KEY=your_api_key_here

Run the backend:
python app.py

Backend URL:
http://localhost:5000

---

**FRONTEND SETUP (REACT + VITE)**

Go to frontend folder:
cd frontend

Install dependencies:
npm install

Start the app:
npm run dev

Frontend URL:
http://localhost:5173

---

**FEATURES**

AI-powered intelligent chat using Groq LLaMA 3

Professional left-aligned chat UI

Auto-scroll functionality

Clean message bubbles

Sci-fi background theme

Responsive layout

Easy to customize layout and styles

---

**NOTES**

Requires a valid Groq API key

Backend and frontend must run at the same time

Internet connection required for AI response

Secure API key handling using .env

**DEMO VIDEO URL LINK**

https://docs.google.com/videos/d/1HwhQ_tavoafw1vpSpjtbabLjat7_DMzrjbtXj5G58nE/edit?usp=sharing

