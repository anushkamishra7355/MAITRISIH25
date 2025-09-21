from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend_script import chatbot_response

app = FastAPI()

# Allow frontend (Vite default port 5173)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/api/chat")
def chat(user_input: str):
    reply = chatbot_response(user_input)
    return {"response": reply}