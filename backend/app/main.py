from fastapi import FastAPI

app = FastAPI(title="Backbeat")


@app.get("/api/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
