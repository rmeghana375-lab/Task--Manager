from bson import ObjectId
from datetime import datetime

def task_serializer(task):
    return {
        "id": str(task["_id"]),
        "title": task["title"],
        "description": task.get("description", ""),
        "status": task.get("status", "pending"),
        "created_at": task.get("created_at", "")
    }