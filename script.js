// pulling Elements from my HTML so they can be interactive with user input
//----------------------------------------------------------------------------
const dailyCard = document.getElementById("forecastCard")
const cityForecast = document.getElementById("cityForecast")
const searchBtn = document.getElementById("search-btn")

// when a user "clicks" the search button this function occurs
//-----------------------------------------------------
searchBtn.addEventListener("click", ()=>{
    
    // the value in the input box is stored in cityName
    //----------------------------------------------------- 
    const cityName = document.getElementById("input-city").value;
    
    // Async function that gets data from API (open weather map) and then reads and formats it for display in the dashboard on the html
    //-----------------------------------------------------
    async function getWeather(){
        try {
            //clear previous searches
            dailyCard.innerHTML = "";
            cityForecast.innerHTML = "";
            
            //the call to server
            const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${cityName}&appid=e0dcb9a1febe264829e45b0fb57c073e&units=metric`);
            //the response
            const data = await response.json();
            //filter data so we only have 1 per day (in this case the data at noon)
            const dailyData = data.list.filter(item => item.dt_txt.includes("12:00:00"));

            //get the name of the city we have data for
            const city = document.createElement("h3")
            city.textContent = "City: " + data.city.name;
            //add to HTML for display
            cityForecast.appendChild(city);

            //function to take the data and display the forcast for each day 
            dailyData.forEach((day) => {
                // create Element article becasue each card is its own piece of data that could be moved
                const forecast = document.createElement("article")
                //takes the string and translates it to a Date
                const dateObj = new Date(day.dt_txt);
                // converts the Date to day fo the week, in this case i wanted it in english and full length word
                const dayName = dateObj.toLocaleDateString("en-US", {weekday: "long"})

                const date = document.createElement("p")
                date.textContent = dayName;

                const temp = document.createElement("p");
                temp.textContent = "Temp: " + Math.round(day.main.temp) + " °C";

                const description = document.createElement("p");
                description.textContent = day.weather[0].description;
               
                //adding the data to card
                forecast.appendChild(date)
                forecast.appendChild(temp)
                forecast.appendChild(description)
                //addings cards to dashboard
                dailyCard.appendChild(forecast)
                // output.appendChild(dailyCard)
                
            })
        }
        //if the user enters a city that has no data or does not exist, then the function returns 1 card that says unavailable 
        catch(error) {
            console.error("oops:", error);
            
            const forecast = document.createElement("article")
            const city = document.createElement("p");
            city.textContent = "Unavailable";

            forecast.appendChild(city)
            dailyCard.appendChild(forecast)

        }
    }
    //call the async function when the button is clicked
    getWeather();
})

