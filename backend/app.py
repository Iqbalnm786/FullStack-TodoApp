from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # Allow React frontend to connect

todos = []

@app.route("/todos", methods=["GET"])
def get_todos():
    return jsonify(todos)

@app.route("/todos", methods=["POST"])
def add_todo():
    data = request.get_json()
    todos.append({"task": data["task"], "done": False})
    return jsonify({"message": "Task added!"})

@app.route("/todos/<int:index>", methods=["PUT"])
def update_todo(index):
    todos[index]["done"] = not todos[index]["done"]
    return jsonify({"message": "Task updated!"})

@app.route("/todos/<int:index>", methods=["DELETE"])
def delete_todo(index):
    todos.pop(index)
    return jsonify({"message": "Task deleted!"})

if __name__ == "__main__":
    app.run(debug=True)
