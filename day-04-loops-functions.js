//loops
//Print numbers from 1 to 10.
for (let i = 1; i <=10; i++) {
    console.log(i);
}
//Print even numbers between 1 and 50.
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}
//Print odd numbers between 1 and 50.
for (let i = 1; i <= 50; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}
//Multiplication table of 7.
let n=7;
for (let i = 1; i <= 10; i++) {
    console.log(`${n} x ${i} = ${n * i}`);
}
//Sum of numbers from 1 to 100.
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(`Sum of numbers from 1 to 100 is: ${sum}`);
//Reverse a number.
let k=123;
let last, rev=0;
while (k > 0) {
    last = k % 10;
    rev = rev * 10 + last;
    k = Math.floor(k / 10);
}
console.log(`Reversed number is: ${rev}`);
//Count the number of digits in a number.
let z=123;
let num=z;
let last_digit, count = 0;
while (z > 0) {
    last = z % 10;
    count++;
    z = Math.floor(z / 10);
}
console.log(`Number of digits in the ${num} is: ${count}`);
//Factorial of a number.
let f=5;
let fact=1;
while (f > 0) {
    fact *= f;
    f--;
}
console.log(`Factorial of the number is: ${fact}`);
//print a pyramid pattern.
let line=5;
for (let i = 1; i <= line; i++) {
    for (let j = 1; j <= i; j++) {
        console.log('*');
    }
}
//Functions
//Adding two numbers.
function add(a, b) {
    return a + b;
}
console.log(add(5, 10));
//Squre of f(n)
function sqrt(a) {
    return a*a;
}
console.log(sqrt(5));
//finding largest among three
function comp(a,b,c){
    if(a>b&&a>c){
        return a;
    }else if(b>a&&b>c){
        return b;
    }else{
        return c;
    }
}
let a=10,b=9,c=18;
console.log("largest value is ",comp(a,b,c));
//celcius to farenhite
function convert(C){
    let F=(9/5)*C+32;
    return F;
}
let C=10;
console.log("F=",convert(C));
//Reversing a string
function Rev(str) {
  let reversed = "";
  for (let i = str.length - 1; i >= 0; i--) {
    reversed += str[i];
  }
  return reversed;
}
let str="Piyush";
console.log("reversed=",Rev(str))