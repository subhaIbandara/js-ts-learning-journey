

# JavaScript Switch Statement

## 1. What is `switch`?

The JavaScript `switch` statement is a conditional control-flow structure that allows us to execute different blocks of code based on a matching expression value.

## 2. Basic Syntax

```javascript
switch (expression) {
    case value1:
        // Code to execute
        break;

    case value2:
        // Code to execute
        break;

    default:
        // Code to execute if no case matches
}
```

| Keyword | Purpose |
|---|---|
| `switch` | Evaluates the expression |
| `case` | Defines a possible matching value |
| `break` | Exits the switch statement |
| `default` | Executes when no case matches |

## 3. Basic Example

```javascript
const role = "admin";

switch (role) {
    case "admin":
        console.log("Full access");
        break;

    case "user":
        console.log("Limited access");
        break;

    default:
        console.log("Unknown role");
}
```

**Output:**
```text
Full access
```

The `switch` statement checks the value of `role` against each case and executes the matching block.

## 4. Why Use `switch`?

| Reason | Explanation |
|---|---|
| Readability | Makes code easier to read when checking multiple exact values |
| Less repetition | Avoids repeating the same variable comparison |
| Maintainability | Makes it easy to add or remove cases |
| Default handling | Provides a default block when no case matches |
| Grouping cases | Allows multiple cases to share the same logic |

## 5. Special Cases

### 5.1 What Happens Without `break`?

Without `break`, JavaScript continues executing the following cases, even if their values do not match. This is called **fall-through**.

```javascript
const status = 200;

switch (status) {
    case 200:
        console.log("Success");

    case 400:
        console.log("Bad Request");

    default:
        console.log("Completed");
}
```

**Output:**
```text
Success
Bad Request
Completed
```

**Remember:** Use `break` to prevent unwanted fall-through.

### 5.2 Grouping Multiple Cases

Multiple cases can share the same code block when they need the same behaviour.

```javascript
const browser = "Chrome";

switch (browser) {
    case "Chrome":
    case "Firefox":
    case "Edge":
        console.log("Supported browser");
        break;

    default:
        console.log("Unsupported browser");
}
```

**Output:**
```text
Supported browser
```

### 5.3 Strict Comparison (`===`)

The `switch` statement uses strict equality. It checks both value and data type.

```javascript
const status = "200";

switch (status) {
    case 200:
        console.log("Success");
        break;

    default:
        console.log("No match");
}
```

**Output:**
```text
No match
```

The string `"200"` and number `200` are different values because their data types are different.

## 6. Advanced Concepts

### 6.1 Using Expressions

A `switch` expression does not have to be a variable. It can also be an expression that produces a value.

```javascript
const number = 10;

switch (number % 2) {
    case 0:
        console.log("Even number");
        break;

    default:
        console.log("Odd number");
}
```

### 6.2 Using `switch (true)`

`switch (true)` allows us to evaluate conditions inside the `case` statements.

```javascript
const score = 85;

switch (true) {
    case score >= 90:
        console.log("Excellent");
        break;

    case score >= 75:
        console.log("Good");
        break;

    case score >= 50:
        console.log("Pass");
        break;

    default:
        console.log("Fail");
}
```

**Output:**
```text
Good
```

**Remember:** Although this is possible, `if...else` is usually easier to read when checking ranges or complex conditions.

### 6.3 Using `return` Inside a Function

When a `switch` statement is inside a function, `return` can return a value and immediately exit the function.

```javascript
function getStatusMessage(status) {
    switch (status) {
        case 200:
            return "Success";

        case 404:
            return "Not Found";

        case 500:
            return "Server Error";

        default:
            return "Unknown Status";
    }
}

console.log(getStatusMessage(200));
```

**Output:**
```text
Success
```

### 6.4 Block Scope Inside Cases

Cases share the same switch block scope. Declaring the same `let` or `const` variable in multiple cases can cause a duplicate declaration error.

Use `{}` to create separate block scopes.

```javascript
const type = "admin";

switch (type) {
    case "admin": {
        const message = "Admin access";
        console.log(message);
        break;
    }

    case "user": {
        const message = "User access";
        console.log(message);
        break;
    }
}
```

## 7. `switch` vs `if...else`

| Situation | Recommended |
|---|---|
| Matching one expression against multiple exact values | `switch` |
| Checking number ranges | `if...else` |
| Checking multiple different conditions | `if...else` |
| Checking complex logical expressions | `if...else` |
| Menu selection | `switch` |
| Evaluating several conditions | `if...else` |

## 8. Best Practices

- Use `break` when you want to stop execution after a matching case.
- Use `default` to handle unexpected or unmatched values.
- Group cases when they need to execute the same logic.
- Keep case blocks simple and readable.
- Prefer `if...else` for ranges and complex conditions.
- Avoid unnecessary use of `switch (true)`.

## 9. Key Takeaway

Use `switch` when comparing one expression against multiple exact values.

Use `if...else` when checking ranges, complex conditions, or multiple different expressions.

