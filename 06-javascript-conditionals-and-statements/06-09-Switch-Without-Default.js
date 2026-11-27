const status = 200;

switch (status) {
    case 200:
        console.log("Success");
        break;

    case 404:
        console.log("Not Found");
        break;

    case 500:
        console.log("Server Error");
        break;
}

//Output: Success

// 2. if no case matches

const statusCode = 403;

switch (statusCode) {
    case 200:
        console.log("Success");
        break;

    case 404:
        console.log("Not Found");
        break;
}

//Output: -- Nothing here