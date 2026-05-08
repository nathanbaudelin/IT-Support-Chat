# Local AI IT Support Chat (LLM Workshop Project)

This project is a simple web-based chat application built for a workshop about Large Language Models (LLMs). It demonstrates how to run and interact with a local AI model using **Ollama** and a minimal full-stack setup.

The goal is to understand how LLMs work in practice by building a small "ChatGPT-like" interface that runs completely locally.

---

## 🧠 Context

This project was created as part of an educational workshop introducing:

- What Large Language Models (LLMs) are
- How to run models locally using Ollama
- How to connect a frontend to an LLM backend
- Basic prompt engineering (system prompts, role-based behavior)
- Simple full-stack integration (frontend → Node.js → Ollama API)

The model is configured as an **IT support assistant** that answers technical questions and helps troubleshoot common issues.

---

## 🎯 Project Goal

The purpose of this project is to:

- Provide a minimal working example of a local AI chat system
- Demonstrate how LLMs can be integrated into web applications
- Show how to structure a simple API layer between UI and model
- Make LLM concepts accessible to beginners through a hands-on demo

---

## 🏗️ Architecture

```
Frontend (HTML/CSS/JS)
        ↓
Node.js Express Server
        ↓
Ollama Local API
        ↓
LLM Model (batiai/gemma4-e2b:q4 or custom IT support model)
```

---

## 🚀 Features

- Simple chat UI (WhatsApp-style bubbles)
- Local LLM powered by Ollama
- IT support assistant behavior (custom system prompt)
- Markdown rendering for AI responses
- "Thinking..." indicator while waiting for responses
- Fully local execution (no external API required)

---

## 📦 Requirements

Make sure you have installed:

- Node.js (>= 18)
- npm
- Ollama installed and running

Install Ollama:
```
curl -fsSL https://ollama.com/install.sh | sh
```

---

## 🧠 Setup LLM (Ollama)

Pull or create your model:

```
ollama pull batiai/gemma4-e2b:q4
```

OR custom IT support model:

```
ollama create it-support -f Modelfile
```

Test it:

```
ollama run it-support
```

---

## 🖥️ Run the Project

### 1. Install dependencies

```
npm install
```

---

### 2. Start Ollama

Make sure Ollama is running:

```
ollama serve
```

Or simply:

```
ollama run it-support
```

(keep it available locally on port `11434`)

---

### 3. Start the backend server

```
node server.js
```

Server runs at:

http://localhost:3000

---

### 4. Open the frontend

Open your browser and go to:

http://localhost:3000

---

## 💬 Usage

- Type a message in the input box
- The AI responds as an IT support assistant
- Markdown formatting is supported (lists, code blocks, etc.)
- A "The AI is thinking..." indicator appears while processing

---

## ⚙️ Configuration

In `server.js`, you can change the model:

```
model: "it-support"
```

or:

```
model: "batiai/gemma4-e2b:q4"
```

---

## 📚 Learning Outcomes

By exploring this project, you will learn:

- How LLM inference works locally
- How to connect frontend ↔ backend ↔ model
- How system prompts shape AI behavior
- How to build a minimal AI product from scratch

---

## 🧪 Possible Improvements

- Streaming responses (token-by-token output)
- Chat history persistence (database)
- Authentication system
- Multi-model selector
- Voice input/output
- Deployment (Docker)

---

## 📄 License

This project is for educational purposes and workshop use.