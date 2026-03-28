// Select elements
const passwordInput = document.getElementById("password");
const lengthInput = document.getElementById("length");
const copyBtn = document.querySelector(".copy");
const form = document.querySelector("form");

const hidePassCheckbox = document.getElementById("hide_pass");

// Checkboxes
const lowercaseEl = document.getElementById("lowercase");
const uppercaseEl = document.getElementById("uppercase");
const numbersEl = document.getElementById("numbers");
const symbolsEl = document.getElementById("symbols");
const excludeDuplicateEl = document.getElementById("exclude-duplicate");
const includeSpacesEl = document.getElementById("include-spaces");

// Character sets
const lowerChars = "abcdefghijklmnopqrstuvwxyz";
const upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "!@#$%^&*()_+~|}{[]:;?><,./-=";
const spaceChar = " ";
function togglePasswordVisibility() {
  if (hidePassCheckbox.checked) {
    passwordInput.type = "text";        
    } else {    
    passwordInput.type = "password";
    }   
}

hidePassCheckbox.addEventListener("change", togglePasswordVisibility);
// Generate password
function generatePassword(options) {
  let chars = "";

  if (options.lowercase) chars += lowerChars;
  if (options.uppercase) chars += upperChars;
  if (options.numbers) chars += numberChars;
  if (options.symbols) chars += symbolChars;
  if (options.includeSpaces) chars += spaceChar;

  if (!chars) return "Select at least one option";

  let password = "";
  const used = new Set();

  for (let i = 0; i < options.length; i++) {
    let char;

    do {
      char = chars[Math.floor(Math.random() * chars.length)];
    } while (options.excludeDuplicate && used.has(char));

    password += char;
    used.add(char);
  }

  return password;
}

// Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const options = {
    length: parseInt(lengthInput.value) || 10,
    lowercase: lowercaseEl.checked,
    uppercase: uppercaseEl.checked,
    numbers: numbersEl.checked,
    symbols: symbolsEl.checked,
    excludeDuplicate: excludeDuplicateEl.checked,
    includeSpaces: includeSpacesEl.checked,
  };

  const password = generatePassword(options);
  passwordInput.value = password;
});

// Copy to clipboard
copyBtn.addEventListener("click", () => {
  if (!passwordInput.value) return;

  navigator.clipboard.writeText(passwordInput.value);
  copyBtn.textContent = "Copied!";
  
  setTimeout(() => {
    copyBtn.textContent = "copy";
  }, 1500);
});

