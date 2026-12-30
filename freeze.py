from flask_frozen import Freezer
from app import app
import os

app.config['FREEZER_DESTINATION'] = 'docs'
# Important: tells Frozen-Flask to use relative links so CSS/JS work on username.github.io/repo-name/
app.config['FREEZER_RELATIVE_URLS'] = True

app.config['TESTING'] = True

freezer = Freezer(app)

if __name__ == "__main__":
    freezer.freeze()
    with open(os.path.join(app.config['FREEZER_DESTINATION'], 'CNAME'), 'w') as f:
        f.write('mikemaps.com')

# Create empty .nojekyll file so GitHub Pages skips the Jekyll build
open(os.path.join(app.config['FREEZER_DESTINATION'], '.nojekyll'), 'w').close()