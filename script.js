let historyDisplay = document.getElementById("history");
let outputDisplay = document.getElementById("output");

function append(value) {
  outputDisplay.textContent += value;
}

function clearDisplay() {
  outputDisplay.textContent = "";
  historyDisplay.textContent = "";
}

function deleteChar() {
  outputDisplay.textContent = outputDisplay.textContent.slice(0, -1);
}

function calculate() {
  try {
    historyDisplay.textContent = outputDisplay.textContent;
    outputDisplay.textContent = eval(outputDisplay.textContent.replace('÷', '/').replace('×', '*'));
  } catch {
    outputDisplay.textContent = "Error";
  }
}
