/*---Calculator---*/
let num1 = 10;
let num2 = 4;
console.log("The sum of your numbers is: ",(num1 + num2));
console.log("The difference of your numbers is: ",(num1 - num2));
console.log("The product of your numbers is: ",(num1 * num2));
console.log("The quotient of your numbers is: ",(num1 / num2));

/*---logical operators---*/
let maths_marks = 31;
let science_marks = 56;
if (maths_marks>=33){
    console.log("You have passed the mathematics subject");
}else{
    console.log("You have not passed the mathematics subject");
}

if (science_marks>=33){
    console.log("You have passed the science subject");
}else{
    console.log("You have not passed the science subject");
}


/*swapping of two numbers*/
let a = 10;
let b = 20;
console.log("Before swapping: a =", a, "b =", b);
let c = a;
a = b;
b = c;
console.log("After swapping: a =", a, "b =", b);