# MedVision AI — Frontend ↔ FastAPI Integration Contract

**Frontend Base URL:** `http://localhost:4200`  
**Backend Base URL:** `http://localhost:8000`

---

## 1. CORS Configuration (Required in FastAPI `main.py`)

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:4200"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)