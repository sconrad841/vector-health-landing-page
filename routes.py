import os
from typing import List
from fastapi import FastAPI, APIRouter, Request
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel


class WaitlistRequest(BaseModel):
    name: str
    email: str
    tracking_focus: List[str]


def create_app(static_dir: str) -> FastAPI:
    api = APIRouter()

    @api.get("/health")
    def health():
        return {"ok": True}

    @api.post("/waitlist")
    async def join_waitlist(payload: WaitlistRequest):
        # Log waitlist details to stdout for developer inspectability
        print(f"[WAITLIST SIGNUP] Name: {payload.name} | Email: {payload.email} | Tracking: {', '.join(payload.tracking_focus)}")
        
        # TODO: Connect waitlist form submission to Supabase.
        # Database table schema suggestion:
        # table: waitlist
        # columns:
        #  - id: SERIAL PRIMARY KEY / UUID
        #  - name: VARCHAR(255)
        #  - email: VARCHAR(255) UNIQUE
        #  - tracking_focus: TEXT[] / JSONB
        #  - created_at: TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
        
        return {
            "success": True,
            "message": "You're on the list. We'll be in touch as early access opens.",
            "name": payload.name
        }

    app = FastAPI()
    app.include_router(api, prefix="/api")

    if os.path.isdir(static_dir):
        assets_dir = os.path.join(static_dir, "assets")
        if os.path.isdir(assets_dir):
            app.mount("/assets", StaticFiles(directory=assets_dir), name="assets")

        @app.get("/{path:path}")
        async def spa_fallback(request: Request, path: str):
            file_path = os.path.join(static_dir, path)
            if path and os.path.isfile(file_path):
                return FileResponse(file_path)
            return FileResponse(
                os.path.join(static_dir, "index.html"),
                headers={
                    "Cache-Control": "no-cache, no-store, must-revalidate",
                    "Pragma": "no-cache",
                    "Expires": "0",
                },
            )

    return app
