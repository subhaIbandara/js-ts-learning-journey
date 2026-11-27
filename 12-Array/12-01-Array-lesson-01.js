const browsers = ["Google Chrome", "Firefox", "Safari", "Microsoft Edge"];

// 1. Array indexes start from 0
// First element: index 0
// Second element: index 1
// Third element: index 2
// Fourth element: index 3

// ---- Use positive indexes to access elements from the beginning --
console.log(browsers[0]) // Google Chrome
console.log(browsers[1]) // Firefox

// --- Use negative indexes with .at() to access elements from the end --
console.log(browsers.at(-1)); // negative index , as here last element will be the -1
console.log(browsers.at(-2)); // Safari (second-last element))
// Remember: browsers[-1] does not work like browsers.at(-1).

// .length returns the total number of elements
console.log(browsers.length)

//How do we find the last element?
//There are two ways:

console.log("last element is", browsers[browsers.length - 1])

console.log("last element is", browsers.at(-1))

console.log("last Index is", browsers.length -1)


// Note: How this works - browsers[browsers.length - 1];
// JavaScript evaluate this : [browsers.length - 1] > [4 - 1] > 3 > "Microsoft Edge"
// Why are there two browsers? 1. The outer browsers[...] means: Get an element from the array. 2. The inner browsers.length - 1 calculates which index to access.
// Simple: browsers[index] > calculating the index dynamically instead of writing 3 manually.
