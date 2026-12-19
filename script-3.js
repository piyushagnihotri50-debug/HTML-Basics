//Write a program to check whether a number is positive, negative or zero
let num=23;

if(num > 0) {
    console.log("The number is positive.");
} else if(num == 0) {
    console.log("The number is zero.");
} else {
    console.log("The number is negative.");
}
//Write a program to check whether a number is even or odd
if(num % 2 == 0) {
    console.log("The number is even.");
} else {
    console.log("The number is odd.");
}
//Write a program to find the largest of three numbers
let a=2,b=3,c=4;
if(a > b && a > c) {
    console.log("a is the largest number.");
} else if(b > a && b > c) {
    console.log("b is the largest number.");
}else {
    console.log("c is the largest number.");
}
//Create a program to calculate grades based on marks:
let marks=85;
switch(true) {
    case (marks >= 90):
        console.log("Grade: A+");
        break;
    case (marks >= 80 && marks < 90):
        console.log("Grade: A");
        break;
    case (marks >= 70 && marks < 80):
        console.log("Grade: B");
        break;
    case (marks >= 60 && marks < 70):
        console.log("Grade: C");
        break;
    default:
        console.log("Need Improvement.");
}
//Create a simple calculator using the switch statement.
let op = '+';
let x=10,y=5;
switch(op) {
    case '+':
        console.log(x + y);
        break;
    case '-':
        console.log(x - y);
        break;
    case '*':
        console.log(x * y);
        break;
    case '/':
        console.log(x / y);
        break;
    default:
        console.log("Invalid operator.");
}