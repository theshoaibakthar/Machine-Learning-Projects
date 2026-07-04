# Bangalore House Price Prediction

This project is a full-stack machine learning application that predicts house prices in Bangalore based on key features such as location, total square footage, number of bedrooms (BHK), and number of bathrooms.

It combines a trained regression model with a simple web interface so users can enter property details and receive an estimated price instantly.

![alt text](client/assets/App_UI.png)

## Overview

The application consists of three main parts:

- A machine learning model trained on Bangalore real-estate data
- A FastAPI backend that serves predictions
- A lightweight frontend that collects user input and displays results

## Features

- Predict house prices for Bangalore properties
- Select from available localities dynamically loaded from the backend
- Input size, BHK, and bathroom count
- Responsive web UI for quick interaction
- FastAPI-based prediction API

## Project Structure

```text
Bangalore-House-Price-Prediction/
├── client/
│   ├── app.js
│   ├── index.html
│   ├── styles.css
│   └── assets/
├── model/
│   ├── bangalore_house_price_prediction.ipynb
│   ├── bangalore_house_prices.csv
│   ├── bangalore_house_prices_model.pickle
│   ├── columns.json
│   └── images/
├── server/
│   ├── server.py
│   ├── utils.py
│   └── artifacts/
│       ├── columns.json
│       └── bangalore_house_prices_model.pickle
└── README.md
```

## Tech Stack

### Backend
- Python
- FastAPI
- Uvicorn
- Pandas
- NumPy
- Pickle

### Frontend
- HTML
- CSS
- JavaScript

## Dataset

The model is trained on a Bangalore house price dataset stored in:

- [model/bangalore_house_prices.csv](model/bangalore_house_prices.csv)

The dataset includes features such as:
- Total square footage
- Number of bathrooms
- Number of BHK
- Location
- Price

## Model

The machine learning notebook in [model/bangalore_house_price_prediction.ipynb](model/bangalore_house_price_prediction.ipynb) contains the training workflow and preprocessing steps used to build the predictive model.

The trained model and required metadata are stored in:
- [model/bangalore_house_prices_model.pickle](model/bangalore_house_prices_model.pickle)
- [model/columns.json](model/columns.json)

## Setup Instructions

### 1. Clone the repository

```bash
git clone <repository-url>
cd Bangalore-House-Price-Prediction
```

### 2. Create a Python environment

```bash
python -m venv venv
source venv/bin/activate   # On Windows use: venv\Scripts\activate
```

### 3. Install dependencies

```bash
pip install fastapi uvicorn pandas numpy scikit-learn
```

## Run the Application

### Start the backend server

From the project root, run:

```bash
cd server
python server.py
```

This starts the FastAPI server on port 8000.

### Start the frontend

Open the file [client/index.html](client/index.html) in a browser.

If you prefer a local server for the frontend, you can use a simple static server such as:

```bash
cd client
python -m http.server 8001
```

Then open:

```text
http://127.0.0.1:8001/index.html
```

## API Endpoints

### GET /get_location_names
Returns the list of available locations used by the model.

### POST /predict_home_price
Accepts:
- `total_sqft`
- `location`
- `bhk`
- `bath`

Returns:
- `estimated_price`

## Example Prediction

You can test the backend using `curl`:

```bash
curl -X POST "http://127.0.0.1:8000/predict_home_price" \
  -H "Content-Type: application/x-www-form-urlencoded" \
  -d "total_sqft=1200&location=Whitefield&bhk=3&bath=2"
```

## Notes

- The backend loads the trained model and feature columns from the `server/artifacts` directory when the app starts.
- The frontend communicates with the backend using JavaScript's fetch API.
- The UI is designed as a simple demo of how machine learning can be integrated into a real web application.

## Future Improvements

Possible enhancements include:
- Add authentication and user history
- Improve model accuracy with more advanced algorithms
- Add charts and price trend insights
- Deploy the app using Docker or cloud hosting
