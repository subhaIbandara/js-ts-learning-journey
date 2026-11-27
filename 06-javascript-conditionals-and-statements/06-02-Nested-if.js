let age = 26;

if(age >= 18){

    console.log("IF block executed")
    if ( age > 25){
        console.log("Nested IF block executed")
    }
} else {
    console.log("ELSE block executed")
}

// -----

if ( age >= 26 ){

    console.log("You are eligible to travel alone.")
    if(age > 25 ){
        console.log("You can travel internationally.")
    }
} else {
    console.log("You cannot travel alone. You need an adult to accompany you")
}