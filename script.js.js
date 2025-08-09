function calculate(operation) {
  const input = document.getElementById("input").value;
  const resultDiv = document.getElementById("result");

  try {
    let numbers = input.split(',').map(Number);
    if (numbers.some(isNaN)) throw new Error("Invalid input.");

    let result;
    const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
    const variance = arr => {
      let m = mean(arr);
      return mean(arr.map(x => (x - m) ** 2));
    };
    const std = arr => Math.sqrt(variance(arr));

    switch (operation) {
      case 'mean':
        result = mean(numbers);
        break;
      case 'variance':
        result = variance(numbers);
        break;
      case 'std':
        result = std(numbers);
        break;
      case 'min':
        result = Math.min(...numbers);
        break;
      case 'max':
        result = Math.max(...numbers);
        break;
      case 'sum':
        result = numbers.reduce((a, b) => a + b, 0);
        break;
      default:
        result = "Unknown operation";
    }

    resultDiv.textContent = `${operation.toUpperCase()}: ${result}`;
  } catch (e) {
    resultDiv.textContent = "Error: " + e.message;
  }
}

function clearInput() {
  document.getElementById("input").value = '';
  document.getElementById("result").textContent = 'Result will appear here';
}
