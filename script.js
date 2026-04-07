const output = document.getElementById("weather-display")
const dailyCard = document.getElementById("forecastCard")
const cityForecast = document.getElementById("cityForecast")
const searchBtn = document.getElementById("search-btn")


searchBtn.addEventListener("click", ()=>{

    const cityName = document.getElementById("input-city").value;
    
    async function getWeather(){
        try {
            dailyCard.innerHTML = "";
            cityForecast.innerHTML = "";

            const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=e0dcb9a1febe264829e45b0fb57c073e&units=metric`);
            const data = await response.json();
            const dailyData = data.list.filter(item => item.dt_txt.includes("18:00:00"));

            const city = document.createElement("h3")
            city.textContent = "City: " + data.city.name;
            cityForecast.appendChild(city);

            dailyData.forEach((day) => {
                const forecast = document.createElement("article")
                const dateObj = new Date(day.dt_txt);
                const dayName = dateObj.toLocaleDateString("en-US", {weekday: "long"})

                const date = document.createElement("p")
                date.textContent = dayName;

                const temp = document.createElement("p");
                temp.textContent = "Temp: " + Math.round(day.main.temp) + " °C";

                const description = document.createElement("p");
                description.textContent = day.weather[0].description;
               

                forecast.appendChild(temp)
                forecast.appendChild(description)
                forecast.appendChild(date)
                dailyCard.appendChild(forecast)
                // output.appendChild(dailyCard)
                
            })
        }
        catch(error) {
            console.error("oops:", error);
            
            const city = document.getElementById("city")
            city.textContent = "Unavailable";

            const temp = document.getElementById("temp");
            temp.textContent = "Unavailable";

            const description = document.getElementById("description");
            description.textContent = "Unavailable";

        }
    }
    getWeather();
})

