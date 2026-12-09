
let str = prompt("Enter a sentence:");

let characters = 0;
let vowels = 0;
let consonants = 0;
let spaces = 0;

let reverse = "";
let word = "";
let longestWord = "";

// Traverse each character
for (let i = 0; i < str.length; i++) {

    let ch = str[i];

    // Count spaces
    if (ch === " ") {
        spaces++;

        // Check longest word
        if (word.length > longestWord.length) {
            longestWord = word;
        }

        word = "";
    }
    else {
        characters++;
        word = word + ch;

        // Convert uppercase letters for comparison
        let small = ch;

        if (ch >= "A" && ch <= "Z") {
            small = String.fromCharCode(ch.charCodeAt(0) + 32);
        }

        // Count vowels
        if (small === "a" || small === "e" ||
            small === "i" || small === "o" ||
            small === "u") {

            vowels++;
        }
        // Count consonants
        else if (small >= "a" && small <= "z") {
            consonants++;
        }
    }
}

// Check last word
if (word.length > longestWord.length) {
    longestWord = word;
}

// Reverse the sentence
for (let i = str.length - 1; i >= 0; i--) {
    reverse = reverse + str[i];
}

// Display results
console.log("Total Characters: " + characters);
console.log("Total Vowels: " + vowels);
console.log("Total Consonants: " + consonants);
console.log("Total Spaces: " + spaces);
console.log("Reverse Sentence: " + reverse);
console.log("Longest Word: " + longestWord);
