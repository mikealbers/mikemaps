from flask_frozen import Freezer
from app import app

app.config['FREEZER_DESTINATION'] = 'docs'
# Important: tells Frozen-Flask to use relative links so CSS/JS work on username.github.io/repo-name/
app.config['FREEZER_RELATIVE_URLS'] = True

app.config['TESTING'] = True

freezer = Freezer(app)

if __name__ == "__main__":
    print("Building to: ", freezer.root)
    freezer.freeze()