CROPWISE - RUN INSTRUCTIONS

1. Install Python packages:
   pip install -r requirements.txt

2. Copy .env.example to a new file named .env.
   Open .env and replace YOUR_MYSQL_PASSWORD with your MySQL password.
   If your password contains special characters, URL-encode them.

3. Make sure MySQL is running and the database exists:
   CREATE DATABASE crop_recommendation;

4. Start CropWise from this PS folder:
   uvicorn main:app --reload

5. Open:
   http://127.0.0.1:8000

CROP GUIDE DATA NOTE
The 63 crop names come from the dominant_crop column of the supplied
1997-2015 dataset. Season counts and 10th-90th percentile soil/weather
ranges are calculated from records where each crop is listed as dominant.
They describe historical observations, not guaranteed crop requirements
or agronomic optimum ranges. Verify local recommendations with an
agronomist or agricultural university before using them for cultivation.

MODEL NOTE
The historical dataset has 63 distinct crop labels. The currently supplied
trained model has 15 output classes. The Crop Guide shows all dataset crops;
it does not claim the ML model can predict all 63.

IMAGE NOTE
Crop card images are loaded from Wikipedia (see Frontend/crop_images.js) and need
internet access. If a photo is unavailable, the card uses hero.jpg as a fallback.

FERTILIZER NOTE
fertilizer.py compares your pH, nitrogen, organic carbon and the season's rainfall
with the normal range (10th-90th percentile) of the predicted crop in the dataset.
Each comparison result decides one piece of advice. Doses are typical values; confirm
with your local agriculture office.

DATABASE NOTE
The project now creates a crop_guide table automatically and seeds it on the
first request to /crop-guide. Existing prediction_history records are kept.
Prediction history is still shared across visitors because login/user-specific
history is not implemented in this version.
