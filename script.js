const apiKey = "d9f106142c6a3f62950449d15455f219";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    var data = await response.json();
    // console.log(data);

// const humidity = data.main.humidity
// const icon = document.getElementById("icon")
// if(humidity < 60){
//  icon.src = "www.png"     
//     }

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) +" °c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " Km/h";


}


searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
});

// This runs after page loads
window.onload = () => {
  console.log("Weather app loaded!");

  // Fetch current weather data
  fetch("https://api.openweathermap.org/data/2.5/weather?q=New York&appid=YOUR_API_KEY&units=metric")
    .then(res => res.json())
    .then(data => {
      document.querySelector(".humidity4").textContent = data.main.humidity + "%";
      document.querySelector(".wind").textContent = data.wind.speed + " km/h";

      if (data.rain && data.rain["1h"]) {
        console.log("Rain:", data.rain["1h"]);
      }
    });
};







