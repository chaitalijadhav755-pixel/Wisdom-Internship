
let num = Number(prompt("Enter a number"));

if (num > 0) {
    console.log("Number is Positive");
}
else if (num < 0) {
    console.log("Number is Negative");
}
else {
    console.log("Number is Zero");
}

if (num !== 0) {
    if (num % 2 === 0) {
        console.log("Number is Even");
    }
    else {
        console.log("Number is Odd");
    }

if (num % 3 === 0 && num % 5 === 0) {
    console.log("Divisible by both 3 and 5");
}
else {
    console.log("Not divisible by both 3 and 5");
}


let n = num;

if (n < 0) {
    n = -n;
}

if (n >= 10 && n <= 99) {
    console.log("Two-digit number");
}
else if (n >= 100 && n <= 999) {
    console.log("Three-digit number");
}
else {
    console.log("Other number");
}
