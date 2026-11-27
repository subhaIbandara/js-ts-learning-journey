
# JavaScript Conditional Statements – If, Else & Nested If

## IF-ELSE in simple
**Example**

```
let age = 20;

if (age > 18) {
console.log("You can travel alone using public transportation or your own vehicle.");
} else {
console.log("You cannot travel alone. You need an adult to accompany you.");
}

```

### 1. If Condition

   * Executes when the condition is true. 
   * Uses comparison operators such as >, <, >=, <=, ===, and !==.

### 2. Else Condition
   * Executes when the if condition is false.
   * Does not need a condition inside parentheses.

### 3. Only One Block Executes
  *  In an if...else statement, only one of the two blocks executes.
        * It means JavaScript executes either the if block OR the else block, never both at the same time.

### 4. Curly Braces { }
* Define the block of code to execute.
* They are recommended even when there is only one statement.

### 5. Important Difference: > vs >=
* `>` means greater than.
* `>=` means greater than or equal to.

**Remember: if checks the condition, and else handles the remaining case.**_

_____

## Nested If Statements
A nested if statement means placing one if statement inside another if statement.

**Example:**

```
let age = 26;

if (age >= 18) {
    console.log("You can travel alone using public transportation or your own vehicle within your country's borders.");

    if (age > 25) {
        console.log("You can travel alone using public transportation or your own vehicle internationally.");
    }
}

```

### Understanding the Example

**When age = 20:**

1. Outer condition (age >= 18) is true.
2. Inner condition (age > 25) is false.
3. Only the outer block's message is printed. 

**When age = 26:**

1. Outer condition (age >= 18) is true.
2. Inner condition (age > 25) is true.
3. Both messages are printed.

#### !IMPORTANT
4. An inner if statement executes only when its parent if condition is true.

### Important Things to Remember – Nested If
1.    A nested if statement is an if statement inside another if statement.
2.    The inner if condition is checked only when the outer if condition is true.
3.    If the outer condition is false, the inner if statement will not execute.
4.    Each if statement has its own condition.
5.    Use curly braces { } to define each code block.
6.    Nested conditions can have multiple levels, but avoid unnecessary nesting to keep code readable.

 ___

## Nested If-Else Statements

A nested if...else statement means placing an if...else statement inside another if or else block.

**Example:**

```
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

```
## Important Things to Remember – Nested If-Else
1.    You can place an if...else statement inside another if or else block.
2.    The inner condition is checked only when its parent block executes.
3.    Each if statement has its own else block.
4.    An else belongs to the nearest unmatched if.
5.    Only one branch of each individual if...else statement executes.
6.    Use proper indentation to make nested conditions easier to understand.
### !IMPORTANT
7. Nested if...else statements allow you to check multiple conditions and handle different outcomes.

---
## Learning Point
* if – Executes code when a condition is true.
* else – Executes code when the condition is false.
* nested if – Checks an additional condition inside another if statement.
* nested if...else – Checks another condition and handles both true and false outcomes inside a parent block.