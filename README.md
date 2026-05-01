# BMI Calculator

A simple, clean browser-based Body Mass Index (BMI) Calculator built with vanilla HTML, CSS, and JavaScript. Enter your weight and height, click the button, and instantly see your BMI score and weight condition category.


## Features

- Calculates BMI instantly from weight (kg) and height (cm) inputs
- Displays the numeric BMI result to two decimal places
- Classifies the result into one of four weight condition categories: Underweight, Normal weight, Overweight, or Obese
- Clean, responsive glassmorphism-style UI with a gradient background
- No dependencies — pure HTML, CSS, and JavaScript

## BMI Categories

| BMI Range | Weight Condition |
|---|---|
| Below 18.5 | Underweight |
| 18.5 – 24.9 | Normal weight |
| 25.0 – 29.9 | Overweight |
| 30.0 and above | Obese |

## How to Use

1. Enter your **weight in kilograms** in the weight field
2. Enter your **height in centimetres** in the height field
3. Click **Calculate BMI**
4. Your BMI score and weight condition will appear below

## How to Run Locally

```bash
# Clone the repository
git clone https://github.com/ukofi/bmi-calculator.git

# Navigate into the folder
cd bmi-calculator

# Open in your browser
open index.html
```

No build tools or installations required.

## Project Structure

```
bmi-calculator/
├── index.html      # Main HTML structure and form inputs
├── style.css       # Styling, gradient background, and glassmorphism effect
└── script.js       # BMI calculation logic and DOM manipulation
```

## Code Highlights

**BMI Calculation Formula (`script.js`)**

The standard BMI formula is:

```
BMI = weight (kg) / height (m)²
```

Since the user inputs height in centimetres, the value is divided by 100 to convert it to metres before the calculation is applied.

**Weight Condition Logic (`script.js`)**

An `if / else if / else` chain evaluates the calculated BMI against the four standard WHO weight categories and updates the DOM with the corresponding condition label dynamically.

**Glassmorphism UI (`style.css`)**

The card uses `rgba(255, 255, 255, 0.3)` background with a `box-shadow` to create a frosted-glass effect, layered over a `linear-gradient` background that flows from light blue to light pink.

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)

## Author

**Unathi Kofi** — [github.com/ukofi](https://github.com/ukofi)
