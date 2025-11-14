// Elements
const generateBtn = document.getElementById("generate-btn");
const genderSelect = document.getElementById("gender-select");
const userCard = document.getElementById("user-card");
const userImage = document.getElementById("user-image");
const userName = document.getElementById("user-name");
const userEmail = document.getElementById("user-email");
const userPhone = document.getElementById("user-phone");
const userLocation = document.getElementById("user-location");
const statusMessage = document.getElementById("status-message");

// Fetch a random user from the API
async function fetchRandomUser() {
  // Get gender filter value
  const gender = genderSelect.value; // "" | "male" | "female"
  let url = "https://randomuser.me/api/";

  // If user selected a gender, add as query parameter
  if (gender) {
    url += `?gender=${gender}`;
  }

  try {
    statusMessage.textContent = "Loading user data...";
    userCard.classList.add("hidden");

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    // API returns an array in data.results
    const user = data.results[0];

    // Fill UI with user data
    const fullName = `${capitalize(user.name.title)} ${capitalize(
      user.name.first
    )} ${capitalize(user.name.last)}`;

    const locationText = `${user.location.city}, ${user.location.state}, ${user.location.country}`;

    userImage.src = user.picture.large;
    userImage.alt = fullName;
    userName.textContent = fullName;
    userEmail.textContent = user.email;
    userPhone.textContent = user.phone;
    userLocation.textContent = locationText;

    // Show card
    userCard.classList.remove("hidden");
    statusMessage.textContent = "User loaded successfully ✅";
  } catch (error) {
    console.error(error);
    statusMessage.textContent =
      "Error fetching user data. Please try again.";
    userCard.classList.add("hidden");
  }
}

// Helper to capitalize first letter
function capitalize(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Event listeners
generateBtn.addEventListener("click", fetchRandomUser);

// Optional: load one user when the page first loads
window.addEventListener("DOMContentLoaded", fetchRandomUser);
