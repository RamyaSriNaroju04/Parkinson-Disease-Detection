const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const predictButton = document.getElementById("predictButton");
const predictionText = document.getElementById("predictionText");
const confidenceText = document.getElementById("confidenceText");

imageInput.addEventListener("change", () => {
  const file = imageInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    preview.src = e.target.result;
    preview.style.display = "block";
    predictButton.disabled = false;
  };
  reader.readAsDataURL(file);
});

predictButton.addEventListener("click", async () => {
  const file = imageInput.files[0];
  if (!file) return;

  const formData = new FormData();
  formData.append("image", file);

  try {
    const response = await fetch("http://localhost:5000/predict", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    predictionText.textContent = `Prediction: ${data.prediction}`;
    confidenceText.textContent = `Confidence: ${(data.confidence * 100).toFixed(2)}%`;
  } catch (err) {
    predictionText.textContent = "Error: " + err.message;
    confidenceText.textContent = "";
  }
});
