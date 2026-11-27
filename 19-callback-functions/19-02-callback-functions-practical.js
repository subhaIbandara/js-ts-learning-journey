//##JavaScript Callback Exercises
//
//Exercise 1: Basic callback
//Task: Create a function called greet() that:
//1. Prints "Hello!".
//2. Calls the callback function.
//3. Pass another function called sayGoodbye() as the callback.
//4. The callback should print "Goodbye!".

// Regular Callback

//function greet(callback) {
//
//    console.log("Hello!");
//    callback();
//}
//
//function sayGoodbye() {
//    console.log("Goodbye!", "Regular Callback")
//}
//
//greet(sayGoodbye);

// Anonymous Function Callback

//function greet(callback) {
//
//     console.log("Hello!");
//     callback();
//}
//
//greet(function() {
//     console.log("Goodbye!", "Anonymous Function Callback")
//});
//
//// Arrow Function Callback
//
//function greet(callback) {
//
//    console.log("Hello!");
//    callback();
//}
//
//greet(() => {
//
//     console.log("Goodbye!", "Arrow Function Callback")
//});

//Exercise 2: Pass a callback with a different message
//Task: Create a function called showMessage(callback).
//- It should print "Starting...".
//- Then execute the callback.
//- Create two separate functions: successMessage() and errorMessage().
//- Pass each function to showMessage().

//function showMessage(callback) {
//
//    console.log("Starting...");
//    callback();
//}
//
//// Regular
//
//function successMessage(){
//
//     console.log("Operation successful!.", "Regular")
//}
//
//function errorMessage(){
//
//     console.log("Something went wrong.", "Regular")
//}
//
//// Success Message.
//showMessage(successMessage);
//
//// Error
//showMessage(errorMessage);
//
//// --- Anonymous ---
//
//showMessage(function () {
//
//    console.log("Operation successful!.", "Anonymous")
//});
//
//showMessage(function () {
//
//     console.log("Something went wrong.", "Anonymous")
//});
//
//// --- Arrow ---
//
//showMessage( () => {
//
//     console.log("Operation successful!.", "Arrow")
//});
//
//showMessage(() => {
//
//     console.log("Something went wrong.", "Arrow")
//});

//Exercise 3: Callback with a parameter
//Task: Create a function called processUser(name, callback).
//- It should print "Processing user...".
//- Then call the callback and pass the user's name to it.
//- Create a callback function called showUser(name).
//- It should print "Welcome, John!".

const name = "Niluka";

function processUser(name, callback) {

    console.log("Processing user...");
    callback(name);
}

function showUser(name) {

    console.log("Welcome", name , "!")
}

processUser(name, showUser(name));