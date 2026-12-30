from flask import Flask, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/about/")
def about():
    return render_template("about.html")

@app.route("/shortcuts/")
def shortcuts():
    return render_template("shortcuts.html")

@app.route("/bike-atlas/bikeparking/")
def bikeparking():
    return render_template("bikeparking.html")

if __name__ == "__main__":
    app.run(debug=True)