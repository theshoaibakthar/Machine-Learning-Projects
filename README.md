# Machine Learning Projects

Machine learning projects in Python, from model training in notebooks to a small deployed app.

## Projects

### [Bangalore House Price Prediction](Bangalore-House-Price-Prediction/)

A full-stack ML app that estimates house prices in Bangalore from location, total square feet, BHK and bathrooms.

- Regression model trained on Bangalore real-estate data, with outlier removal, one-hot encoded locations, and Linear Regression, Lasso and Decision Tree compared with `GridSearchCV`.
- FastAPI backend that loads the saved model and serves predictions and the list of locations.
- Lightweight HTML / CSS / JavaScript frontend.

See the project README and `Deployment.md` for how to run and deploy it.

### [Combating Subscriber Churn with Targeted Marketing](Combating-Subscriber-Churn-with-Targeted-Marketing/)

For AZ Watch, an educational video streaming platform: predicts which subscribers are likely to churn and finds customer segments to support subscriber personas for marketing.

**Techniques:** one-hot encoding and scaling, Logistic Regression, Decision Tree and Random Forest classifiers, K-Means clustering, segment profiling.

## Tech stack

Python, pandas, NumPy, scikit-learn, Matplotlib, Jupyter, FastAPI.
