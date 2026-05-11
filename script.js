// Task 1 – Predict the Output
 
console.log("Task 1 – Predict the Output");
 
console.log("10" + 5);         
// Output: 105
// Datatype: string
 
console.log(10 + true);        
// Output: 11
// Datatype: number
 
console.log(false + null);     
// Output: 0
// Datatype: number
 
console.log("Hello" + undefined);
// Output: Helloundefined
// Datatype: string
 
console.log([1,2] + 5);        
// Output: 1,25
// Datatype: string
 
 
// Task 2 – Implicit Type Casting
 
 
console.log("\nTask 2 – Implicit Type Casting");
 
// String + Number
let ex1 = "Age: " + 25;
console.log(ex1, "-", typeof ex1);
 
// Boolean + Number
let ex2 = true + 10;
console.log(ex2, "-", typeof ex2);
 
// Array + String
let ex3 = [1, 2] + " Hello";
console.log(ex3, "-", typeof ex3);
 
// Object + Number
let ex4 = {} + 5;
console.log(ex4, "-", typeof ex4);
 
// Null + Number
let ex5 = null + 20;
console.log(ex5, "-", typeof ex5);
 
 
 
// Task 3 – Explicit Type Casting
 
 
console.log("\nTask 3 – Explicit Type Casting");
 
console.log(Number("500"));   
// 500
 
console.log(Number(true));    
// 1
 
console.log(Number(false));   
// 0
 
console.log(Number(null));    
// 0
 
console.log(Number("abc"));   
// NaN
 
console.log(Number([100]));   
// 100
 
 
 
// Task 4 – Boolean Constructor
 
 
console.log("\nTask 4 – Boolean Constructor");
 
console.log(Boolean(""));           
// false
 
console.log(Boolean("javascript")); 
// true
 
console.log(Boolean(0));            
// false
 
console.log(Boolean(1));            
// true
 
console.log(Boolean(null));         
// false
 
console.log(Boolean(undefined));    
// false
 
console.log(Boolean([]));           
// true
 
console.log(Boolean({}));           
// true
 
 
 
// Task 5 – Student Pass or Fail
 
 
console.log("\nTask 5 – Student Pass or Fail");
 
let mark = 45;
 
if (mark > 35) {
    console.log("Pass");
} else {
    console.log("Fail");
}
 
 
 
// Task 6 – Voting Eligibility
 
 
console.log("\nTask 6 – Voting Eligibility");
 
let age = 20;
 
if (age >= 18) {
    console.log("Eligible");
} else {
    console.log("Not Eligible");
}
 
 
 
// Task 7 – Greatest Number
 
 
console.log("\nTask 7 – Greatest Number");
 
let a = 50;
let b = 80;
let c = 30;
 
if (a > b && a > c) {
    console.log("A is greatest");
} else if (b > a && b > c) {
    console.log("B is greatest");
} else {
    console.log("C is greatest");
}
 
 
 
// Task 8 – Traffic Light System
 
 
console.log("\nTask 8 – Traffic Light System");
 
let signal = "red";
 
switch(signal) {
    case "red":
        console.log("Stop");
        break;
 
    case "yellow":
        console.log("Ready");
        break;
 
    case "green":
        console.log("Go");
        break;
 
    default:
        console.log("Invalid Signal");
}
 
 
 
// Task 9 – Login System
 
 
console.log("\nTask 9 – Login System");
 
let username = "admin";
let password = "1234";
 
if (username === "admin") {
 
    if (password === "1234") {
        console.log("Login Success");
    } else {
        console.log("Invalid Password");
    }
 
} else {
    console.log("Invalid Username");
}
 
 
 
// Task 10 – Session Finder
 
 
console.log("\nTask 10 – Session Finder");
 
let hour = 14;
 
if (hour >= 1 && hour <= 12) {
    console.log("Morning");
 
} else if (hour >= 13 && hour <= 15) {
    console.log("Afternoon");
 
} else if (hour >= 16 && hour <= 19) {
    console.log("Evening");
 
} else if (hour >= 20 && hour <= 24) {
    console.log("Night");
 
} else {
    console.log("Invalid Hour");
}
 
 
 
// Bonus Challenge 
 
 
console.log("\nBonus Challenge");
 
console.log(true + true);     
// 2
 
console.log("5" - 2);         
// 3
 
console.log("5" + 2);         
// 52
 
console.log(null + 1);        
// 1
 
console.log(undefined + 1);   
// NaN
 
console.log(Boolean(" "));    
// true
 
console.log(Number(true));    
// 1
 