let age = 20;

if (age >= 18) {
    console.log("You are eligible to travel alone.");

    if (age > 25) {
        console.log("You can travel internationally.");
    } else {
        console.log("You can travel within your country only.");
    }

} else {
    console.log("You cannot travel alone. You need an adult to accompany you.");
}

// Note: Nested if: A second decision that depends on the first decision.