const btnElement = document.getElementById("btn");
const resultElement = document.getElementById("bmi-result");
const weightConditionElement = document.getElementById("weight-condition");

//click event
btnElement.addEventListener("click", calculateBMI);

function calculateBMI() {
  const weightElementValue = document.getElementById("weight").value / 100;
  const heightElementValue = document.getElementById("height").value / 100;
  const bmi =
    (weightElementValue / (heightElementValue * heightElementValue)) * 100;
  resultElement.value = bmi.toFixed(2);

  if (bmi < 18.5) {
    weightConditionElement.innerText = ` You are underweight.`;
  } else if (bmi >= 18.5 && bmi < 24.9) {
    weightConditionElement.innerText = ` You are normal weight.`;
  } else if (bmi >= 25 && bmi < 29.9) {
    weightConditionElement.innerText = ` You are overweight.`;
  } else {
    weightConditionElement.innerText = ` You are obese.`;
  }
}
