import requests

BASE_URL = "http://127.0.0.1:5000/todos"

# 1Test POST (Add a new todo)
response = requests.post(BASE_URL, json={"task": "Finish Full Stack Task"})
print("POST:", response.json())

# Test GET (View all todos)
response = requests.get(BASE_URL)
print("GET:", response.json())

# 3Test PUT (Toggle done/undone)
response = requests.put(f"{BASE_URL}/0")
print("PUT:", response.json())

# Test DELETE (Remove the first todo)
response = requests.delete(f"{BASE_URL}/0")
print("DELETE:", response.json())
