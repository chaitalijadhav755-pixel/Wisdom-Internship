
let username = prompt("Enter your username:");

let valid = true;
let hasNumber = false;

// Condition 1: Minimum 5 characters
if (username.length < 5) {
    console.log("Invalid: Username must contain at least 5 characters.");
    valid = false;
}

// Condition 2: Username must not contain spaces
for (let i = 0; i < username.length; i++) {
    if (username[i] === " ") {
        console.log("Invalid: Username must not contain spaces.");
        valid = false;
        break;
    }
}

// Condition 3: Username must start with alphabet
let first = username[0];

if (!((first >= "A" && first <= "Z") ||
      (first >= "a" && first <= "z"))) {
    console.log("Invalid: Username must start with an alphabet.");
    valid = false;
}

// Condition 4: Username must contain at least one number
for (let i = 0; i < username.length; i++) {
    if (username[i] >= "0" && username[i] <= "9") {
        hasNumber = true;
        break;
    }
}

if (hasNumber === false) {
    console.log("Invalid: Username must contain at least one number.");
    valid = false;
}

// Condition 5: Username must not end with a number
let last = username[username.length - 1];

if (last >= "0" && last <= "9") {
    console.log("Invalid: Username must not end with a number.");
    valid = false;
}

// Final result
if (valid === true) {
    console.log("Username is Valid.");
}
else {
    console.log("Username is Invalid.");
}
