from flask import Flask, render_template, request, jsonify
from pymongo import MongoClient
from datetime import datetime

app = Flask(__name__)

# Connect to MongoDB
client = MongoClient("mongodb://127.0.0.1:27017/")
db = client["feedbackDB"]
collection = db["feedbacks"]

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/submit", methods=["POST"])
def submit():
    data = request.json

    feedback = {
        "name": data["name"],
        "email": data["email"],
        "rating": int(data["rating"]),
        "message": data["message"],
        "created_at": datetime.now()
    }

    collection.insert_one(feedback)

    return jsonify({"message": "Feedback Submitted Successfully!"})

if __name__ == "__main__":
    app.run(debug=True)