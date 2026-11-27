// switch can evaluate Boolean conditions.
let score = 80;

switch(true){

    case (score >= 90):
        console.log("Grade A")
        break;
    case (score >= 80):
        console.log("Grade B")
        break;
    case (score >= 70):
        console.log("Grade C")
        break;
    case (score >= 60):
        console.log("Grade D")
        break;
    case (score >= 50):
        console.log("Grade E")
        break;
    default:
        console.log(" Failed")
}