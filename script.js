// ======================================
// Week 3 - Assignment 1
// JavaScript Integrated Core Basics
// ======================================

// --------------------------------------
// Task 1: Basic Math & Type Adjustments
// --------------------------------------

console.log("===== Task 1 =====");

let number = "50";          // String
number = Number(number);    // Convert string to number

number += 10;               // Add 10
number++;                   // Increment by 1

console.log("Final Result:", number);


// --------------------------------------
// Task 2: Variable Declarations & Truthy Check
// --------------------------------------

console.log("\n===== Task 2 =====");

const username = "Fatima";

if (username) {
    console.log("Welcome, " + username + "!");
} else {
    console.log("Please provide a username.");
}


// --------------------------------------
// Task 3: Simple Grading System
// --------------------------------------

console.log("\n===== Task 3 =====");

let score = 85;

if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 75) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}


// --------------------------------------
// Task 4: Simple Number Multiplier
// --------------------------------------

console.log("\n===== Task 4 =====");

let base = 5;

for (let i = 1; i <= 5; i++) {
    console.log(base + " multiplied by " + i + " is " + (base * i));
}