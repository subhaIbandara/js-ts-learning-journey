// Duplicate case values in a switch.

let x = 10;

switch(x){
    case 10:
        let a = 2;
        let b =2;
        console.log( "Case 10 part 1", a+ b + (x*x))
        break;
    case 10:
            let d = 2;
            let e = 2;
            console.log( "Case 10 part 2", d + e + (x/x))
            break;
}

// JavaScript allows duplicate case values syntactically, but it does not execute both matching cases automatically.
// JavaScript executes the first matching case. Once it encounters break, it exits the switch.

//### Key takeaways
//
//| Concept | Explanation |
//|---|---|
//| Duplicate cases | JavaScript allows them, but the first matching case is selected. |
//| `break` | Exits the switch statement. |
//| Fall-through | Execution continues into subsequent cases when `break` is missing. |
//| `let` inside switch | Case clauses share the same block scope. |
//| Curly braces `{}` | Create a separate block scope for each case. |

let y = 10;

switch (y) {
    case 10: {
        let a = 2;
        console.log(a);
        break;
    }

    case 20: {
        let a = 5;
        console.log(a);
        break;
    }
}