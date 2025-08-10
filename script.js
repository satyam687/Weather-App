  const apiKey = 'f00c38e0279b7bc85480c3fe775d518c'; // Your OpenWeatherMap API key

    $(document).ready(function () {
      // Default city on load
      weatherFn('Noida');

      $('#city-input-btn').click(function () {
        const city = $('#city-input').val().trim();
        if (city) {
          weatherFn(city);
        } else {
          alert('Please enter a city name.');
        }
      });
    });

    async function weatherFn(city) {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

      try {
        const res = await fetch(url);
        const data = await res.json();

        if (res.ok) {
          weatherShowFn(data);
        } else {
          alert(data.message || 'City not found. Please try again.');
        }
      } catch (error) {
        console.error('Error fetching weather data:', error);
        alert('Failed to fetch weather data.');
      }
    }

    function weatherShowFn(data) {
      $('#city-name').text(`${data.name}, ${data.sys.country}`);
      $('#date').text(moment().format('MMMM Do YYYY, h:mm:ss a'));
      $('#temperature').html(`Temperature: ${Math.round(data.main.temp)}°C`);
      $('#description').text(`Conditions: ${data.weather[0].description}`);
      $('#wind-speed').html(`Wind Speed: ${data.wind.speed} m/s`);
      $('#weather-icon').attr(
        'src',
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`
      );

      // Check for rain info
      if (data.rain && data.rain['1h']) {
        $('#rain-info').text(`Rain volume (last 1h): ${data.rain['1h']} mm`);
      } else if (data.rain && data.rain['3h']) {
        $('#rain-info').text(`Rain volume (last 3h): ${data.rain['3h']} mm`);
      } else {
        $('#rain-info').text('No rain');
      }

      $('#weather-info').fadeIn();
    }