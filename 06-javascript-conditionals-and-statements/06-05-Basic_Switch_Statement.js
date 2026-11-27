let day = 2;
let a = 10;
let b = 20;

switch(day) {
    case 1:
        console.log("SundaY")
        break;
    case 2:
        console.log("Monday")
        let c = 30;
        console.log("Sum", a + b + c)
        break;
    case 3:
        console.log("Tuesday")
        break;
    case 4:
        console.log("Wednesday")
        break;
    case 5:
        console.log("Thursday")
        break;
    case 6:
        console.log("Friday")
        break;
    case 7:
        console.log("Saturday")
        break;

    default:
        console.log("Not a Day")
}