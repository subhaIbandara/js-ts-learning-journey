// switch uses strict equality (===), not loose equality (==).
let a = 0;
console.log(typeof a)

switch (a){

    case false:
        console.log(" False matched")
        break;
    case 0:
        console.log(" 0 Matched")
        break;
}
// JavaScript uses strict equality (===) when comparing the switch value with each case.
// So 0 and false are different values because they have different data types.

//| Comparison    | Result  |
//|---------------|-------- |
//| `0 === false` | `false` |
//| `0 === 0`     | `true`  |
//
//Therefore:
//- case false does not match.
//- case 0 matches.
//- JavaScript executes console.log("0 Matched").