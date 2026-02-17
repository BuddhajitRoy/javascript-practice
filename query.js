// simple calculator (question no 1)

// var a= Number(prompt("Enter the first Number"));
// var b= Number(prompt("Enter the second Number"));
// var c = prompt("Enter the Operator(+,-,*,/):");

// var result;
// if(c === "+"){
//     result = a+b;    
// }
// if(c === "-"){
//     result = a-b;    
// }
// if(c === "*"){
//     result = a*b;    
// }
// if(c === "/"){
//     result = a/b;    
// }

// alert(result);


// Even or  odd  (question no 2)

// var a = Number(prompt("Enter the first Number"));

// let result;

// if(a%2==0){
//     result = "Even";
// }
// else if(a%2!=0) {
//     result = "odd";
// }
// else{
//     result="Invalid data";
// }

// alert(result);

// positive negetive or zero (3rd question)

// let a = Number(prompt("Enter the number"))

// let result;

// if(a>0){
//     result="Positive"
// }
// else if(a<0){
//     result="Negetive"
// }
// else if(a==0){
//     result="Zero"
// }
// else{
//     result="Invalid Things"
// }
// alert(result);

// age checker to give vote or not

// var a = Number(prompt("Enter your age"));

// if (a>=18) {
//     alert("You can give vote")
// }
// else{
//     alert("You can't give vote")
// }

// password checker
// let userpassword="12345";
// let password =prompt("Enter your password")

// if (userpassword===password) {
//     alert("Great Correct password")
// }
// else{
//     alert("Enter the correct password")
// }

// Log in system

// let username= "Buddhajit";
// let userpassword = "12345";

// let Username= prompt("Enter the username");
// let Userpassword = prompt("Enter your Password");

// if (username ===Username && userpassword === Userpassword) {
//     alert("Login Successfull");
// }
// else if (username!=Username || userpassword===Userpassword){
//     alert("Enter valid username but Password is correct");
// }
// else if (username===Username || userpassword!=Userpassword){
//     alert("Enter valid password but Username is correct");
// }
// else{
//     alert("Enter Valid Details");
// }


// Grade calculator

// let a = Number(prompt("Enter your mark"))

// if (a>=80 && a<=100) {
//     alert("A grade")
// }
// else if (a>=60 && a<80) {
//     alert("B grade")
// }
// else if (a>=40 && a<60) {
//     alert("C grade")
// }
// else if (a>=33 && a<40) {
//     alert("D grade")
// }
// else if (a>=0 && a<33) {
//     alert("Fail")
// }
// else{
//     alert("Enter valid Number")
// }

// weekend checker

// let a = prompt("Enter the day(Sunday, Tuesday, Wednessday,Thursday, Friday, Saturday)")

// if (a === "Saturday") {
//     alert("Great today is Holiday");
// }
// else if (a === "sunday"){
//     alert("Great Today is Holiday");
// }
// else{
//     alert("Today is Working Day")
// }

// comfirm Box

// let a = prompt("Do you want to delate(Yes or No)")

// if(a==="Yes"){
//     alert("Delete Successful");
// }
// else if(a==="No"){
//     alert("Delete not successful");
// }
// else{
//     alert("Enter valid input");
// }
// another type
// let result = confirm("Do you want to delete this file?");

// if (result) {
//     alert("File Deleted");
// } else {
//     alert("Cancelled");

// Number guess game

// let a = 7;
// let b = Number(prompt("Enter your predicted Number"));

// if(a===b){
//     alert("Yes your guess is correct");
// }
// else if(b>a){
//     alert("Number is High");
// }
// else if(b<a){
//     alert("Number is low");
// }
// else{
//     alert("Invalid Input");
// }


// Discount system

// let a = Number(prompt("Enter the price"));

// if (a > 600) {
//     alert("You will get 10% Discount and Your final price will be = " + (a - a * 0.10));
// }
// else {
//     alert("You will get 5% Discount and Your final price will be = " + (a - a * 0.05));
// }

// Traffic Light (Switch)

// let color = prompt("Enter the color");

// switch (color.toLowerCase()) {
//     case "red":
//     alert("stop");
//         break;
//     case "orange":
//     alert("Wait");
//         break;
//     case "Green":
//     alert("go");
//     break;
//     default:
//     alert("invalid");
//         break;
// }

// Simple ATM Machine
confirm("Welcome to the bank");

// let balance = 5000;

// let operation = prompt(
//   "Here we are offering you some operations:\n1. Checkbalance\n2. Deposit\n3. Withdrawl"
// );

// switch (operation) {
//   case "1": // Check balance
//     alert("Your current balance is = " + balance);
//     break;

//   case "2": // Deposit
//     let depositAmount = Number(prompt("How much you want to Deposit?"));
//     if (depositAmount > 0) {
//       balance += depositAmount;
//       alert("Your updated balance is = " + balance);
//     } else {
//       alert("Invalid deposit amount!");
//     }
//     break;

//   case "3": // Withdraw
//     let withdrawAmount = Number(prompt("How much you want to Withdraw?"));
//     if (withdrawAmount > 0 && withdrawAmount <= balance) {
//       balance -= withdrawAmount;
//       alert("Your updated balance is = " + balance);
//     } else if (withdrawAmount > balance) {
//       alert("Insufficient balance!");
//     } else {
//       alert("Invalid withdraw amount!");
//     }
//     break;

//   default:
//     alert("Enter a correct operation (1, 2, or 3)");
// }
