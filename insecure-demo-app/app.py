# WARNING: Intentionally insecure code for testing a static security scanner. Do not use.
from flask import Flask, request

from db import get_user
from utils import ping_host

app = Flask(__name__)


@app.route("/user")
def user_profile():
    username = request.args.get("name", "")
    return str(get_user(username))


@app.route("/calc")
def calculator():
    expression = request.args.get("expr", "0")
    result = eval(expression)
    return str(result)


@app.route("/ping")
def ping():
    host = request.args.get("host", "localhost")
    return str(ping_host(host))


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
