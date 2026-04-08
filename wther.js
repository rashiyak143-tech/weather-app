const apiKey = "ce0193e85d26cfcce3f0a49f85b2472b"; 

async function getWeather() {
  const city = document.getElementById("city").value.trim();

  if (!city) {
    alert("Enter city name");
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("City not found or API error");
    }

    const data = await response.json();

    document.getElementById("city-name").innerText = data.name;
    document.getElementById("temperature").innerText = `Temperature: ${data.main.temp} °C`;
    document.getElementById("description").innerText = `Weather: ${data.weather[0].description}`;

  } catch (error) {
    alert("❌ Error: " + error.message);
  }
}