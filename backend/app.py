from flask import Flask, render_template, request
import joblib
import numpy as np

app = Flask(__name__)

# Load ML Model
model = joblib.load('models/sales_model.pkl')


# Dashboard Page
@app.route('/')
def home():
    return render_template('index.html')


# Analytics Page
@app.route('/analytics')
def analytics():
    return render_template('analytics.html')


# Recommendation Page
@app.route('/recommendations')
def recommendations():
    return render_template('recommendations.html')


# Prediction Page
@app.route('/prediction')
def prediction():
    return render_template('prediction.html')


# Weather Analysis Page
@app.route('/weather')
def weather():
    return render_template('weather.html')


# AI Prediction Route
@app.route('/predict', methods=['POST'])
def predict():

    quantity = float(request.form['quantity'])

    prediction = model.predict([[quantity]])

    output = round(prediction[0], 2)

    return render_template(
        'prediction.html',
        prediction_text=f'Predicted Sales: ${output}'
    )


# Run Flask App
if __name__ == '__main__':
    app.run(debug=True, port=5050)
