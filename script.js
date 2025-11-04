const url = "https://api.openweathermap.org/data/2.5/weather?units=metric";
let key = "aad02ffa6ba9f1fd4a1cfba226b029e0";
let previousTempC = null;

function animateTemperature(element, fromValue, toValue, durationMs) {
  const start = performance.now();
  const clampNum = (n) => (n < 0 ? Math.ceil(n) : Math.floor(n));
  function frame(now) {
    const elapsed = now - start;
    const t = Math.min(1, elapsed / durationMs);
    const current = fromValue + (toValue - fromValue) * t;
    element.innerText = clampNum(current) + "°C";
    if (t < 1) requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
async function shree(city) {
  const responce = await fetch(url + `&q=${city}` + `&appid=${key}`);
  const result = await responce.json();
  console.log(result);
  let cit = document.querySelector("#city");
  let temp = document.querySelector("#temperature");
  if (result.cod != 200) {
    console.log(result.cod);
    const err = document.querySelector(".error");
    err.classList.add("show");
    err.style.display = "block";
    document.querySelector(".cloud").style.display = "none";
    document.querySelector(".table").style.display = "none";
    document.querySelector("#city").style.display = "none";
    document.querySelector("#temperature").style.display = "none";
  } else {
    let humidit = document.querySelector("#humid");
    let speed = document.querySelector("#speed");
    let mosam = document.querySelector(".cloud img");
    if ("Clear" == result.weather[0].main) {
      mosam.setAttribute("src", "image/clear.png");
    } else if ("Clouds" == result.weather[0].main) {
      mosam.setAttribute("src", "image/clouds.png");
    } else if ("Drizzle" == result.weather[0].main) {
      mosam.setAttribute("src", "image/drizzle.png");
    } else if ("Mist" == result.weather[0].main) {
      mosam.setAttribute("src", "image/mist.png");
    } else if ("Rain" == result.weather[0].main) {
      mosam.setAttribute("src", "image/rain.png");
    } else if ("Snow" == result.weather[0].main) {
      mosam.setAttribute("src", "image/snow.png");
    }
    const cloud = document.querySelector(".cloud");
    const table = document.querySelector(".table");
    const cityEl = document.querySelector("#city");
    const tempEl = document.querySelector("#temperature");
    const err = document.querySelector(".error");

    cloud.style.display = "block";
    table.style.display = "block";
    cityEl.style.display = "block";
    tempEl.style.display = "block";

    cloud.classList.add("reveal");
    table.classList.add("reveal");
    cityEl.classList.add("reveal");
    tempEl.classList.add("reveal");

    err.classList.remove("show");
    err.style.display = "none";
    const nextTemp = Math.round(result.main.temp);
    if (previousTempC === null) {
      temp.innerText = nextTemp + "°C";
    } else {
      animateTemperature(temp, previousTempC, nextTemp, 650);
    }
    previousTempC = nextTemp;
    cit.innerText = result.name;
    humidit.innerText = result.main.humidity + "%";
    speed.innerText = result.wind.speed + "km/h";
  }
}
let buttonnn = document.querySelector(".search button");
let inputEl = document.querySelector(".search input");
buttonnn.addEventListener("click", () => {
  let inpute = inputEl.value;

  shree(inpute);
});

// Submit on Enter key inside the input
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    buttonnn.click();
  }
});

// Ripple effect on button click
buttonnn.addEventListener("click", (e) => {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const span = document.createElement("span");
  span.className = "ripple";
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  span.style.left = x + "px";
  span.style.top = y + "px";
  btn.appendChild(span);
  setTimeout(() => span.remove(), 650);
});
