const ageForm = document.getElementById("ageForm");

const dayInput = document.getElementById("day");
const monthInput = document.getElementById("month");
const yearInput = document.getElementById("year");

const errorMessage = document.getElementById("errorMessage");
const resultBox = document.getElementById("resultBox");

const yearsOutput = document.getElementById("years");
const monthsOutput = document.getElementById("months");
const daysOutput = document.getElementById("days");

// Set maximum year according to current year
const currentYear = new Date().getFullYear();
yearInput.setAttribute("max", currentYear);

ageForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  errorMessage.textContent = "";
  resultBox.classList.remove("show");

  if (!day || !month || !year) {
    showError("Please fill all fields.");
    return;
  }

  if (day < 1 || day > 31) {
    showError("Day must be between 1 and 31.");
    return;
  }

  if (month < 1 || month > 12) {
    showError("Month must be between 1 and 12.");
    return;
  }

  if (year < 1900 || year > currentYear) {
    showError(`Year must be between 1900 and ${currentYear}.`);
    return;
  }

  const birthDate = new Date(year, month - 1, day);

  const isValidDate =
    birthDate.getFullYear() === year &&
    birthDate.getMonth() === month - 1 &&
    birthDate.getDate() === day;

  if (!isValidDate) {
    showError("Please enter a valid date of birth.");
    return;
  }

  const today = new Date();

  if (birthDate > today) {
    showError("Date of birth cannot be in the future.");
    return;
  }

  const age = calculateAge(birthDate, today);

  yearsOutput.textContent = age.years;
  monthsOutput.textContent = age.months;
  daysOutput.textContent = age.days;

  resultBox.classList.add("show");
});

function calculateAge(birthDate, today) {
  let years = today.getFullYear() - birthDate.getFullYear();
  let months = today.getMonth() - birthDate.getMonth();
  let days = today.getDate() - birthDate.getDate();

  if (days < 0) {
    months--;

    const previousMonthLastDate = new Date(
      today.getFullYear(),
      today.getMonth(),
      0
    ).getDate();

    days += previousMonthLastDate;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  return {
    years: years,
    months: months,
    days: days
  };
}

function showError(message) {
  errorMessage.textContent = message;
  resultBox.classList.remove("show");
}