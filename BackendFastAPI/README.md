# FastAPI Backend

## Setup

1. Create and activate a virtual environment
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Run the server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

## Notes

- This version mirrors the original Node/Express architecture with FastAPI.
- It includes auth, interview report generation, and file upload support.
- Ensure your environment variables include `MONGODB_URI`, `JWT_SECRET`, and `GROQ_API_KEY`.
