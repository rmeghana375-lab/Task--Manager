from flask import Flask
from flask_pymongo import PyMongo
from flask_cors import CORS
from config import Config
from routes import init_routes

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)
mongo = PyMongo(app)

init_routes(app, mongo)

if __name__ == "__main__":
    app.run(debug=True, port=5000)