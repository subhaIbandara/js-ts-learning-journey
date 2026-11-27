//Write a JavaScript program that takes a variable score (from 0 to 100) and prints the matching result:
//• 90 to 100. Print "Grade: A".
//• 80 to 89. Print "Grade: B".
//• 70 to 79. Print "Grade: C".
//• 60 to 69. Print "Grade: D".
//• Below 60. Print "Grade: F".

let score = 66;

if (score < 0 || score > 100) {
    console.log("Invalid Score");
} else if (score >= 90) {
    console.log("Grade: A");
} else if (score >= 80) {
    console.log("Grade: B");
} else if (score >= 70) {
    console.log("Grade: C");
} else if (score >= 60) {
    console.log("Grade: D");
} else {
    console.log("Grade: F");
}

// Note : Use a continuous if-else if chain when you are checking multiple conditions for the same decision.