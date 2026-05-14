from flask import Blueprint, request, jsonify
from flask_pymongo import PyMongo
from bson import ObjectId
from datetime import datetime
from models import task_serializer

tasks_bp = Blueprint("tasks", __name__)
mongo = None

def init_routes(app, mongo_instance):
    global mongo
    mongo = mongo_instance
    app.register_blueprint(tasks_bp, url_prefix="/api/tasks")

# ─── GET ALL TASKS ───────────────────────────────
@tasks_bp.route("/", methods=["GET"])
def get_tasks():
    tasks = mongo.db.tasks.find()
    return jsonify([task_serializer(t) for t in tasks]), 200

# ─── GET SINGLE TASK ─────────────────────────────
@tasks_bp.route("/<id>", methods=["GET"])
def get_task(id):
    task = mongo.db.tasks.find_one({"_id": ObjectId(id)})
    if not task:
        return jsonify({"error": "Task not found"}), 404
    return jsonify(task_serializer(task)), 200

# ─── CREATE TASK (POST) ───────────────────────────
@tasks_bp.route("/", methods=["POST"])
def create_task():
    data = request.get_json()
    if not data or not data.get("title"):
        return jsonify({"error": "Title is required"}), 400

    task = {
        "title": data["title"],
        "description": data.get("description", ""),
        "status": data.get("status", "pending"),
        "created_at": datetime.utcnow().isoformat()
    }
    result = mongo.db.tasks.insert_one(task)
    task["_id"] = result.inserted_id
    return jsonify(task_serializer(task)), 201

# ─── UPDATE TASK (PUT) ────────────────────────────
@tasks_bp.route("/<id>", methods=["PUT"])
def update_task(id):
    data = request.get_json()
    updated = {k: v for k, v in data.items() if k in ["title", "description", "status"]}
    
    result = mongo.db.tasks.update_one(
        {"_id": ObjectId(id)},
        {"$set": updated}
    )
    if result.matched_count == 0:
        return jsonify({"error": "Task not found"}), 404

    task = mongo.db.tasks.find_one({"_id": ObjectId(id)})
    return jsonify(task_serializer(task)), 200

# ─── DELETE TASK ──────────────────────────────────
@tasks_bp.route("/<id>", methods=["DELETE"])
def delete_task(id):
    result = mongo.db.tasks.delete_one({"_id": ObjectId(id)})
    if result.deleted_count == 0:
        return jsonify({"error": "Task not found"}), 404
    return jsonify({"message": "Task deleted successfully"}), 200