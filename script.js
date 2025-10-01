let interval;
let time = 0;
let totalTime = 0;

document.getElementById("tankShape").addEventListener("change", renderShapeInputs);

function renderShapeInputs() {
  const shape = document.getElementById("tankShape").value;
  const container = document.getElementById("shapeInputs");
  container.innerHTML = "";

  let html = "";

  switch (shape) {
    case "cylinder":
      html += `<input type="number" id="radius" placeholder="Radius (m)" />
               <input type="number" id="height" placeholder="Height (m)" />`;
      break;
    case "cube":
      html += `<input type="number" id="side" placeholder="Side Length (m)" />`;
      break;
    case "prism":
      html += `<input type="number" id="length" placeholder="Length (m)" />
               <input type="number" id="width" placeholder="Width (m)" />
               <input type="number" id="height" placeholder="Height (m)" />`;
      break;
    case "pyramid":
      html += `<input type="number" id="base1" placeholder="Base Area 1 (m²)" />
               <input type="number" id="base2" placeholder="Base Area 2 (m²)" />
               <input type="number" id="height" placeholder="Height (m)" />`;
      break;
    case "complex":
      html += `<input type="number" id="customVolume" placeholder="Custom Volume (L)" />`;
      break;
  }

  container.innerHTML = html;
}

function calculateVolume() {
  const shape = document.getElementById("tankShape").value;
  let volume = 0;

  switch (shape) {
    case "cylinder":
      const radius = parseFloat(document.getElementById("radius").value);
      const height = parseFloat(document.getElementById("height").value);
      if (isNaN(radius) || isNaN(height)) return alert("Enter valid radius and height.");
      volume = Math.PI * radius * radius * height;
      break;
    case "cube":
      const side = parseFloat(document.getElementById("side").value);
      if (isNaN(side)) return alert("Enter valid side length.");
      volume = side ** 3;
      break;
    case "prism":
      const length = parseFloat(document.getElementById("length").value);
      const width = parseFloat(document.getElementById("width").value);
      const prismHeight = parseFloat(document.getElementById("height").value);
      if (isNaN(length) || isNaN(width) || isNaN(prismHeight)) return alert("Enter valid dimensions.");
      volume = length * width * prismHeight;
      break;
    case "pyramid":
      const base1 = parseFloat(document.getElementById("base1").value);
      const base2 = parseFloat(document.getElementById("base2").value);
      const pyramidHeight = parseFloat(document.getElementById("height").value);
      if (isNaN(base1) || isNaN(base2) || isNaN(pyramidHeight)) return alert("Enter valid base areas and height.");
      volume = (1 / 3) * pyramidHeight * (base1 + base2 + Math.sqrt(base1 * base2));
      break;
    case "complex":
      const customVolume = parseFloat(document.getElementById("customVolume").value);
      if (isNaN(customVolume)) return alert("Enter valid custom volume.");
      volume = customVolume;
      break;
  }

  document.getElementById("volumeDisplay").textContent = `Volume: ${volume.toFixed(1)} m³`;
}


function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${hrs}h ${mins}m ${secs}s`;
}

function startFilling() {
  clearInterval(interval);
  time = 0;

  document.getElementById("timer").textContent = "Time: 0s";
  document.getElementById("timeLeft").textContent = "Time Left: 0s";
  document.getElementById("progressBar").style.width = "0%";

  const shape = document.getElementById("tankShape").value;
  const flowRate = parseFloat(document.getElementById("flowRate").value);
  const liquid = document.getElementById("liquid");

  if (isNaN(flowRate) || flowRate <= 0) {
    alert("Please enter a valid flow rate.");
    return;
  }

  const capacity = parseFloat(document.getElementById("capacity").value);
if (isNaN(capacity) || capacity <= 0) {
  alert("Please enter a valid tank capacity in liters.");
  return;
}

totalTime = Math.ceil(capacity / flowRate);


  const tankHeight = 300;
  const heightPerSecond = tankHeight / totalTime;

  liquid.style.height = "0px";

  interval = setInterval(() => {
    time++;
    const timeRemaining = Math.max(totalTime - time, 0);
    const progressPercent = Math.min((time / totalTime) * 100, 100);

    document.getElementById("timer").textContent = `Time: ${formatTime(time)}`;
    document.getElementById("timeLeft").textContent = `Time Left: ${formatTime(timeRemaining)}`;
    document.getElementById("progressBar").style.width = `${progressPercent}%`;
    document.getElementById("progressLabel").textContent = `${Math.round(progressPercent)}%`;

    const newHeight = heightPerSecond * time;
    liquid.style.height = `${Math.min(newHeight, tankHeight)}px`;

    if (time >= totalTime) {
      clearInterval(interval);
      document.getElementById("timer").textContent += " — Tank is full!";
      document.getElementById("timeLeft").textContent = "Time Left: 0s";
    }
  }, 1000);
}

function resetTank() {
  clearInterval(interval);
  time = 0;
  totalTime = 0;
  document.getElementById("timer").textContent = "Time: 0s";
  document.getElementById("timeLeft").textContent = "Time Left: 0s";
  document.getElementById("liquid").style.height = "0px";
  document.getElementById("progressBar").style.width = "0%";
  document.getElementById("progressLabel").textContent = "0%";
  document.getElementById("flowRate").value = "";
  document.getElementById("shapeInputs").innerHTML = "";
  document.getElementById("volumeDisplay").textContent = "Volume: 0 m³";

}
