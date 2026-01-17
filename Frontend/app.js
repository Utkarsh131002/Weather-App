// app.js
const form = document.getElementById('weatherForm');
const resultBox = document.getElementById('weatherResult');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const city = document.getElementById('cityInput').value;
  const days = document.getElementById('daysInput').value;

  const url = `http://localhost:8080/weather/forecast?city=${city}&days=${days}`;

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('API Error');

    const data = await res.json();
    renderWeather(data);
  } catch (err) {
    resultBox.innerHTML = `<p style='color:#ff8080'>Failed to fetch weather. Check API.</p>`;
    resultBox.classList.remove('hidden');
  }
});

function renderWeather(data) {
  const w = data.weatherResponse;

  let html = `
    <h2>${w.city}, ${w.region}, ${w.country}</h2>
    <p><strong>Condition:</strong> ${w.condition}</p>
    <p><strong>Current Temp:</strong> ${w.temperature}°C</p>
    <h3>Next Days:</h3>
  `;

  data.dayTemp.forEach(d => {
    html += `
      <div class='day-box'>
        <strong>${d.date}</strong><br>
        Min: ${d.minTemp}°C • Max: ${d.maxTemp}°C • Avg: ${d.avgTemp}°C
      </div>
    `;
  });

  resultBox.innerHTML = html;
  resultBox.classList.remove('hidden');
}
