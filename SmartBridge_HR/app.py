from flask import Flask, render_template, request, redirect, url_for, session
import json
import os

app = Flask(__name__)
app.secret_key = "smartbridge123"

# ---------- Load JSON ----------
def load_json(filename):
    path = os.path.join("data", filename)
    if not os.path.exists(path):
        return []
    with open(path, "r") as f:
        return json.load(f)

# ---------- Save JSON ----------
def save_json(filename, data):
    path = os.path.join("data", filename)
    with open(path, "w") as f:
        json.dump(data, f, indent=4)

# ---------- Login ----------
@app.route("/", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        name = request.form["name"]
        role = request.form["role"]
        department = request.form["department"]

        session["name"] = name
        session["role"] = role
        session["department"] = department

        employees = load_json("employees.json")

        employees.append({
            "name": name,
            "role": role,
            "department": department,
            "progress": 0
        })

        save_json("employees.json", employees)

        return redirect("/dashboard")

    return render_template("login.html")


# ---------- Dashboard ----------
@app.route("/dashboard")
def dashboard():

    if "name" not in session:
        return redirect("/")

    tasks = load_json("tasks.json")

    return render_template(
        "dashboard.html",
        name=session["name"],
        role=session["role"],
        department=session["department"],
        tasks=tasks
    )


# ---------- Checklist ----------
@app.route("/checklist")
def checklist():

    tasks = load_json("tasks.json")

    return render_template(
        "checklist.html",
        tasks=tasks
    )


# ---------- Policies ----------
@app.route("/policies")
def policies():

    policies = load_json("policies.json")

    return render_template(
        "policies.html",
        policies=policies
    )


# ---------- AI Chat ----------
@app.route("/chat")
def chat():

    return render_template("chat.html")


# ---------- HR Admin ----------
@app.route("/admin")
def admin():

    employees = load_json("employees.json")

    return render_template(
        "admin.html",
        employees=employees
    )


# ---------- Logout ----------
@app.route("/logout")
def logout():

    session.clear()

    return redirect("/")


if __name__ == "__main__":
    app.run(debug=True)