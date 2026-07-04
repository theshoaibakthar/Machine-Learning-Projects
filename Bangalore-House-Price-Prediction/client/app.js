const API_BASE_URL = 'http://127.0.0.1:8000';
const locationSelect = document.getElementById('location');
const resultCard = document.getElementById('result-card');
const resultValue = document.getElementById('result-value');
const resultNote = document.getElementById('result-note');
const form = document.getElementById('prediction-form');

async function loadLocations() {
  try {
    const response = await fetch(`${API_BASE_URL}/get_location_names`);
    if (!response.ok) {
      throw new Error('Unable to load locations');
    }

    const data = await response.json();
    const locations = data.locations || [];
    locationSelect.innerHTML = '';

    if (!locations.length) {
      const fallbackOption = document.createElement('option');
      fallbackOption.textContent = 'No locations found';
      fallbackOption.value = '';
      locationSelect.appendChild(fallbackOption);
      return;
    }

    locations.forEach((location) => {
      const option = document.createElement('option');
      option.value = location;
      option.textContent = location;
      locationSelect.appendChild(option);
    });
  } catch (error) {
    locationSelect.innerHTML = '<option value="">Unable to load locations</option>';
    resultNote.textContent = 'Start the backend server to enable predictions.';
    resultCard.classList.remove('hidden');
    console.error(error);
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  resultNote.textContent = 'Predicting your home price...';
  resultCard.classList.remove('hidden');
  resultValue.textContent = '…';

  try {
    const response = await fetch(`${API_BASE_URL}/predict_home_price`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      throw new Error('Prediction request failed');
    }

    const data = await response.json();
    const price = Number(data.estimated_price || 0);
    resultValue.textContent = `₹ ${price.toLocaleString('en-IN')} lakh`;
    resultNote.textContent = 'This estimate is powered by the trained model in the server folder.';
  } catch (error) {
    resultValue.textContent = 'Unavailable';
    resultNote.textContent = 'Prediction failed. Make sure the FastAPI server is running on port 8000.';
    console.error(error);
  }
});

window.addEventListener('DOMContentLoaded', loadLocations);
