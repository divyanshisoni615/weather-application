async function getweather() {
    let input = document.getElementById("city").value;

    if (!input) {
        let ans = document.getElementById("weather").innerText = "please enter correct city name:";
        return;
    }


    let api = "453c74663cdbda01486aa8ea8ea905f0";
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${input}&appid=${api}&units=metric`;

    try {
        const ap = await fetch(url);
        const data = await ap.json();
        if (data.cod === 404) {
            document.getElementById("weather").innerText = "not found!";
        }
        else {
            document.getElementById("weather").innerHTML = `
                🌍 ${data.name}<br>
                🌡️ ${data.main.temp}°C<br>
                ☁️ ${data.weather[0].description}
            `;

            const temp = data.main.temp;
            const condition = data.weather[0].main.toLowerCase();

            if (condition.includes("rain")) {
                document.body.style.backgroundImage = "url('rain.jpg')";
            }
            else if (condition.includes("cloud")) {
                document.body.style.backgroundImage = "url('cloud.jpg')";
            }
            else if (condition.includes("clear")) {
                document.body.style.backgroundImage = "url('clear.jpg')";
            }
            else if (condition.includes("snow")) {
                document.body.style.backgroundImage = "url('snow.jpg')";
            }
            else if (condition.includes("mist")) {
                document.body.style.backgroundImage = "url('mist.jpg')";
            }

            if (temp > 30) {
                document.body.style.backgroundImage = "url('sun.png')"
            }
            else if (temp < 10) {
                document.body.style.backgroundImage = "url('snow.png')"
            }
            document.body.style.backgroundSize = "cover";
            document.body.style.backgroundRepeat = "no-repeat";
            document.body.style.backgroundPosition = "center";

        }
    }
    catch (e) {
              document.getElementById("weather").innerText = "error in loading";
          }
}
