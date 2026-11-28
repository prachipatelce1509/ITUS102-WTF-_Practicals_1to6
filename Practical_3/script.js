// var, let and const demonstrate function, block and constant declarations.
var bankName = "Secure Bank Ltd.";
let demoBalance = 10000;
const MAX_TENURE = 30;

function getNumber(id) {
  return Number(document.getElementById(id).value);
}

// Reusable function: EMI = P*r*(1+r)^n / ((1+r)^n - 1)
function calculateEMI(principal, annualRate, months) {
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return principal / months;
  const factor = Math.pow(1 + monthlyRate, months);
  return principal * monthlyRate * factor / (factor - 1);
}

document.getElementById("calculate").addEventListener("click", function () {
  const income = getNumber("income");
  const existing = getNumber("existing");
  const amount = getNumber("amount");
  const rate = getNumber("rate");
  const years = getNumber("years");
  const type = document.getElementById("loanType").value;
  const output = document.getElementById("result");

  if ([income, existing, amount, rate, years].some(Number.isNaN) ||
      income <= 0 || existing < 0 || amount <= 0 || rate < 0 ||
      years <= 0 || years > MAX_TENURE) {
    output.className = "result error";
    output.textContent = "Please enter valid positive values. Tenure must be 1–30 years.";
    return;
  }

  // switch selects a demo eligibility income multiplier by loan type.
  let multiplier;
  switch (type) {
    case "home": multiplier = 0.60; break;
    case "education": multiplier = 0.55; break;
    default: multiplier = 0.50;
  }

  const months = years * 12;
  const emi = calculateEMI(amount, rate, months);
  const availableIncome = income * multiplier - existing;
  const eligible = emi <= availableIncome; // relational + logical operators
  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;
  output.className = "result";
  output.textContent =
    "Estimated EMI: ₹" + emi.toFixed(2) +
    "\nEstimated total interest: ₹" + totalInterest.toFixed(2) +
    "\nLoan check: " + (eligible ? "Within the demo affordability limit" : "Above the demo affordability limit") +
    "\nLoan category: " + type.toUpperCase() +
    "\nThis is an educational estimate, not an actual bank approval.";
});

document.getElementById("tableBtn").addEventListener("click", function () {
  const principal = getNumber("principal");
  const rate = getNumber("simpleRate");
  const holder = document.getElementById("interestTable");
  if (principal <= 0 || rate < 0) {
    holder.textContent = "Enter a positive principal and a non-negative rate.";
    return;
  }
  let html = "<table><tr><th>Year</th><th>Interest (₹)</th><th>Total (₹)</th></tr>";
  // for loop creates yearly rows; while and do-while are also demonstrated below.
  for (let year = 1; year <= 5; year++) {
    const interest = principal * rate * year / 100;
    html += `<tr><td>${year}</td><td>${interest.toFixed(2)}</td><td>${(principal + interest).toFixed(2)}</td></tr>`;
  }
  html += "</table>";
  holder.innerHTML = html;

  let count = 0; // while loop counts five years
  while (count < 5) { count++; }
  let runOnce = 0; // do-while executes at least once
  do { runOnce++; } while (runOnce < 1);
});

document.getElementById("operate").addEventListener("click", function () {
  const operation = document.getElementById("operation").value;
  let message = "";
  switch (operation) {
    case "deposit":
      demoBalance += 1000; // assignment operator
      message = "₹1,000 deposited.";
      break;
    case "withdraw":
      if (demoBalance >= 500) {
        demoBalance -= 500;
        message = "₹500 withdrawn.";
      } else {
        message = "Insufficient demo balance.";
      }
      break;
    default:
      message = "Balance checked.";
  }
  document.getElementById("accountResult").textContent =
    message + " Current demo balance: ₹" + demoBalance.toFixed(2);
});

// Block scope example: `blockMessage` is only available inside this block.
{
  let blockMessage = "Block-scoped let variable";
  const declarationExample = "const cannot be reassigned";
  console.log(blockMessage, declarationExample, bankName);
}
