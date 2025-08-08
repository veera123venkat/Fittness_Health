// Fitness Tracker Data
let activities = JSON.parse(localStorage.getItem("activities")) || [];

// Health Suggestion Logic
function getHealthSuggestion() {
  const age = document.getElementById("age").value;
  const height = document.getElementById("height").value;
  const weight = document.getElementById("weight").value;
  const disease = document.getElementById("disease").value;
  const resultDiv = document.getElementById("health-result");

  if (!age || !height || !weight || !disease) {
    resultDiv.innerHTML = "<p>Please fill in all fields.</p>";
    return;
  }

  // Clear placeholder fields
  document.getElementById("age").placeholder = "";
  document.getElementById("height").placeholder = "";
  document.getElementById("weight").placeholder = "";

  let suggestion = "";
  switch (disease.toLowerCase()) {
    case "fever":
      suggestion = "Take Paracetamol and stay hydrated.";
      break;
    case "diabetes":
      suggestion = "Use Metformin; consult a doctor regularly.";
      break;
    case "asthma":
      suggestion = "Use inhalers as prescribed; avoid allergens.";
      break;
    case "cold":
      suggestion = "Take steam and drink warm water. Try cetirizine.";
      break;
    case "cough":
      suggestion = "Use cough syrup and avoid cold items.";
      break;
    case "leg pain":
      suggestion = "Apply pain relief gel and rest properly.";
      break;
    case "joint pain":
      suggestion = "Take ibuprofen and do mild physiotherapy.";
      break;
    default:
      suggestion = "No suggestion found. Please consult a doctor.";
  }

  resultDiv.innerHTML = `
    <p><strong>Age:</strong> ${age}</p>
    <p><strong>BMI:</strong> ${(weight / ((height / 100) ** 2)).toFixed(2)}</p>
    <p><strong>Suggestion:</strong> ${suggestion}</p>
  `;
}

// Add Activity
function addActivity() {
  const activity = document.getElementById("activity").value;
  const duration = parseInt(document.getElementById("duration").value);
  const category = document.getElementById("category").value;

  if (!activity || !duration || !category) return;

  const entry = { activity, duration, category };
  activities.push(entry);
  localStorage.setItem("activities", JSON.stringify(activities));
  displayActivities(activities);
  clearInputs();
}

// Display Activities
function displayActivities(data) {
  const list = document.getElementById("activity-list");
  list.innerHTML = "";

  data.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = `${item.activity} - ${item.duration} mins [${item.category}]`;
    list.appendChild(li);
  });
}

// Filter Activities
function filterActivities() {
  const filter = document.getElementById("filter").value;
  if (filter === "All") {
    displayActivities(activities);
  } else {
    const filtered = activities.filter((a) => a.category === filter);
    displayActivities(filtered);
  }
}

// Sort Activities
function sortActivities() {
  const sorted = [...activities].sort((a, b) => b.duration - a.duration);
  displayActivities(sorted);
}

// Clear input fields
function clearInputs() {
  document.getElementById("activity").value = "";
  document.getElementById("duration").value = "";
  document.getElementById("category").value = "Cardio";
}

// Initial Load
displayActivities(activities);
