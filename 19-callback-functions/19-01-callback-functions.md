# JavaScript Callback Functions

## What is a Callback?

A callback is a function passed as an argument to another function. The receiving function can execute the callback when needed.

## Key Concepts

- A callback is a function passed to another function.
- A regular function can be used as a callback.
- An anonymous function can be used as a callback.
- An arrow function can be used as a callback.
- A callback can receive parameters.
- A callback is executed when the receiving function calls it.

## Example

```javascript
function greet(callback) {
    console.log("Hello!");
    callback();
}

function sayGoodbye() {
    console.log("Goodbye!");
}

greet(sayGoodbye);
```

**Output:**

```text
Hello!
Goodbye!
```

## Types of Functions Used as Callbacks

**Regular function:**

```javascript
function sayHello() {
    console.log("Hello!");
}

greet(sayHello);
```

**Anonymous function:**

```javascript
greet(function() {
    console.log("Hello!");
});
```

**Arrow function:**

```javascript
greet(() => {
    console.log("Hello!");
});
```

## Important Things to Remember

- `greet(sayHello)` passes the function itself.
- `greet(sayHello())` executes the function immediately.
- Anonymous and arrow functions are not always callbacks. They become callbacks when passed to another function to be called.
- Callbacks do not automatically improve CPU performance or reduce memory usage.

## Practice Exercises

1. Create a basic callback function.
2. Pass different callback functions to the same function.
3. Use an anonymous function as a callback.
4. Use an arrow function as a callback.
5. Pass parameters to a callback.
6. Predict the output of callback examples.