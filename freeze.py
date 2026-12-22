from flask_frozen import Freezer
from app import app

freezer = Freezer(app)

if __name__ == "__main__":
    print("Building to: ", freezer.root)
    freezer.freeze()