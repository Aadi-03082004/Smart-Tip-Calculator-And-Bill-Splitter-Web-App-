const billAmount = document.getElementById("billAmount");
const taxPercent = document.getElementById("taxPercent");
const tipPercent = document.getElementById("tipPercent");
const people = document.getElementById("people");
const currency = document.getElementById("currency");

const totalBill = document.getElementById("totalBill");
const perPerson = document.getElementById("perPerson");

const calculateBtn = document.getElementById("calculateBtn");
const resetBtn = document.getElementById("resetBtn");
const themeSwitch = document.getElementById("themeSwitch");

// Calculation function
calculateBtn.addEventListener("click", () => {
    const bill = parseFloat(billAmount.value);
    const tax = parseFloat(taxPercent.value);
    const tip = parseFloat(tipPercent.value);
    const numPeople = parseInt(people.value);

    if (isNaN(bill) || bill <= 0) {
        alert("Please enter a valid bill amount");
        return;
    }

    if (isNaN(numPeople) || numPeople <= 0) {
        alert("Number of people must be at least 1");
        return;
    }

    const total = bill + (bill * tax / 100) + (bill * tip / 100);
    const perPersonAmount = total / numPeople;

    totalBill.textContent = `Total Bill: ${currency.value} ${total.toFixed(2)}`;
    perPerson.textContent = `Per Person: ${currency.value} ${perPersonAmount.toFixed(2)}`;
});

// Reset function
resetBtn.addEventListener("click", () => {
    billAmount.value = "";
    taxPercent.value = "0";
    tipPercent.value = "10";
    people.value = "1";
    totalBill.textContent = "Total Bill: 0";
    perPerson.textContent = "Per Person: 0";
});

// Dark/Light Mode
themeSwitch.addEventListener("change", () => {
    document.body.classList.toggle("dark");
});
