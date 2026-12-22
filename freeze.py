from flask_frozen import Freezer
from app import app

freezer = Freezer(app)

if __name__ == "__main_":
    freezer.freeze()