from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import utils

app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/get_location_names")
def get_location_names():
    return {
        "locations": utils.get_location_names()
    }


@app.post("/predict_home_price")
def predict_home_price(
    total_sqft: float = Form(...),
    location: str = Form(...),
    bhk: int = Form(...),
    bath: int = Form(...)
):
    estimated_price = utils.get_estimated_price(
        location,
        total_sqft,
        bhk,
        bath
    )

    return {
        "estimated_price": estimated_price
    }


if __name__ == "__main__":
    import uvicorn

    print("Starting FastAPI Server For Home Price Prediction...")
    utils.load_saved_artifacts()

    uvicorn.run(app, host="0.0.0.0", port=8000)

