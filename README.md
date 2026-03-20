# Qwen2.5-Code API with Ollama

This project runs the **Qwen2.5-code:1.5b** model locally using **Ollama** and exposes three API routes to interact with the model:

- `/generate` – Generate code from a natural language prompt
- `/explain` – Explain existing code
- `/fix` – Fix or improve buggy code

---

## Requirements

- [Ollama](https://ollama.com/) installed and configured
- `Qwen2.5-code:1.5b` model downloaded via Ollama
- Node.js / Python (depending on your API implementation)
- Optional: `curl` or Postman for testing the endpoints

---

## API Endpoints

### 1. `/generate`

Generate code based on a natural language prompt.

**Request:**

```http
POST /generate
Content-Type: application/json

{
  "prompt": "Write a Python function that returns the factorial of a number"
}
```

**Response (example):**
```
{
  "code": "def factorial(n):\n    if n == 0:\n        return 1\n    else:\n        return n * factorial(n-1)"
}
```
### 2. `/explain`

Explain a piece of code in plain English.

**Request:**
```
POST /explain
Content-Type: application/json

{
  "code": "def add(a, b):\n    return a + b"
}
```
**Response (example):**
```
{
  "explanation": "This function takes two numbers `a` and `b` and returns their sum."
}
```
### 3. `/fix`

Fix or improve buggy code.

**Request:**
```
POST /fix
Content-Type: application/json

{
  "code": "def divide(a, b):\n    return a / b"
}
```

**Response (example):**
```
{
  "fixed_code": "def divide(a, b):\n    if b == 0:\n        return None\n    return a / b"
}
```

## Run Locally

**Ensure Ollama is installed:**
```
ollama list

You should see qwen2.5-code:1.5b in the list of models.

Run Ollama server (if needed):

ollama serve qwen2.5-code:1.5b
```

**Start your API server (Node.js example):**
```
node server.js
```
**Test endpoints:**
```
Using curl:

curl -X POST http://localhost:3000/generate \
-H "Content-Type: application/json" \
-d '{"prompt":"Write a hello world program in Go"}'
```
