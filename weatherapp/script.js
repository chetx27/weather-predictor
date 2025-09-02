// ...existing code...
const API_KEY = 'YOUR_API_KEY_HERE'; // Replace with your OpenWeatherMap API key
if (!API_KEY || API_KEY === 'YOUR_API_KEY_HERE') {
    alert('Please set your OpenWeatherMap API key in script.js');
}
// ...existing code...

// ...existing code...
const cityList = document.getElementById('cityList');

// Merge window load events
window.addEventListener('load', () => {
    // Populate popular cities
    if (cityList) {
        popularCities.forEach(city => {
            const opt = document.createElement('option');
            opt.value = city;
            cityList.appendChild(opt);
        });
    }
    getWeatherByCity('London');
});

// Speech recognition compatibility
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.onresult = e => {
        cityInput.value = e.results[0][0].transcript;
        handleSearch();
    };
}
// ...existing code...

// UpdateWeatherBackground fix
function updateWeatherBackground(weatherMain) {
    weatherBg.className = 'weather-bg';
    snow.style.display = 'none';
    rain.style.display = 'none';
    clouds.style.display = 'none'; // Fix: hide clouds by default
    snow.innerHTML = '';
    rain.innerHTML = '';
    switch (weatherMain) {
        case 'clear':
            weatherBg.classList.add('sunny');
            break;
        case 'clouds':
            weatherBg.classList.add('cloudy');
            clouds.style.display = 'block';
            break;
        case 'rain':
        case 'drizzle':
            weatherBg.classList.add('rainy');
            createRainAnimation();
            break;
        case 'snow':
            weatherBg.classList.add('snowy');
            createSnowAnimation();
            break;
        case 'thunderstorm':
            weatherBg.classList.add('stormy');
            createRainAnimation();
            break;
        default:
            weatherBg.classList.add('cloudy');
    }
}
// ...existing