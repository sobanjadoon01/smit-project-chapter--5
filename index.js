//_________________________________________QUESTION NO 1 _________________________________________//

//---------------- Task 1: Add Two Numbers ------------------

var num1 = prompt("Enter first number for addition:");
var num2 = prompt("Enter second number for addition:");

var sum = Number(num1) + Number(num2);

document.write("The sum of " + num1 + " and " + num2 + " is: " + sum + "<br><br>");


//_________________________________________QUESTION NO 2 _________________________________________//

//---------------- Task 2: Subtraction ------------------

var num1 = prompt("Enter first number for subtraction: ");
var num2 = prompt("Enter second number for subtraction: ");

var sub = Number(num1) - Number(num2);

document.write("The subtraction of " + num1 + " and " + num2 + " is: " + sub + "<br><br>");

//---------------- Task 3: Multiplication ------------------

var num1 = prompt("Enter first number for multiplication: ");
var num2 = prompt("Enter second number for multiplication: ");

var multi = Number(num1) * Number(num2);

document.write("The multiplication of " + num1 + " and " + num2 + " is: " + multi + "<br><br>");


//---------------- Task 4: Division ------------------

var num1 = prompt("Enter first number for division: ");
var num2 = prompt("Enter second number for division: ");

var div = Number(num1) / Number(num2);

document.write("The division of " + num1 + " and " + num2 + " is: " + div + "<br><br>");


//---------------- Task 5: Modulus ------------------

var num1 = prompt("Enter your first number for modulus: ");
var num2 = prompt("Enter your second number for modulus: ");

var mod = Number(num1) % Number(num2);

document.write("The modulus of " + num1 + " and " + num2 + " is: " + mod + "<br><br>");


//_________________________________________QUESTION NO 3 _________________________________________//

// a. Declare a variable
let value;

// b. Show the value of variable
document.write("Value after variable declaration is: " + value );

// c. Initialize the variable
value = 5;

// d. Show initial value
document.write("Initial value: " + value );

// e. Increment the variable
value++;

// f. Show increment value
document.write("Value after increment is: " + value );

// g. Add 7
value = value + 7;

// h. Show after addition
document.write("Value after addition is: " + value );

// i. Decrement the variable
value--;

// j. Show after decrement
document.write("Value after decrement is: " + value );

// k. Remainder after divide by 3
let remainder = value % 3;

// l. Output remainder
document.write("The remainder is: " + remainder );


//_________________________________________QUESTION NO 4 _________________________________________//


var ticketPrice = 600;
var numberOfTickets = prompt("Enter number of tickets you want to buy:");

var totalCost = ticketPrice * numberOfTickets;

document.write("Total cost to buy " + numberOfTickets + " tickets to a movie is " + totalCost );



// _________________________________________ QUESTION 5 _________________________________________ //

var tableNum = +prompt("Enter number for table:");
document.write(" Multiplication Table of " + tableNum);

for (var i = 1; i <= 10; i++) {
    document.write(" " + tableNum + " x " + i + " = " + (tableNum * i));
}


// _________________________________________ QUESTION 6 _________________________________________ //

var celsius = 25;
var fahrenheit = (celsius * 9/5) + 32;
document.write(" " + celsius + "°C is " + fahrenheit + "°F");

var ftemp = 70;
var ctemp = (ftemp - 32) * 5/9;
document.write(" " + ftemp + "°F is " + ctemp + "°C");


// _________________________________________ QUESTION 7 _________________________________________ //

var item1Price = 650;
var item2Price = 100;
var item1Qty = 3;
var item2Qty = 7;
var shipping = 100;

var totalCost = (item1Price * item1Qty) + (item2Price * item2Qty) + shipping;
document.write(" Total cost of your order is " + totalCost);


// _________________________________________ QUESTION 8 _________________________________________ //

var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;

document.write(" Total Marks: " + totalMarks);
document.write(" Obtained Marks: " + obtainedMarks);
document.write(" Percentage: " + percentage + "%");


// _________________________________________ QUESTION 9 _________________________________________ //

var totalCurrency = (10 * 104.80) + (25 * 28);
document.write(" Total currency in PKR: " + totalCurrency);


// _________________________________________ QUESTION 10 _________________________________________ //

var num = 10;
var result = ((num + 5) * 10) / 2;
document.write(" Result: " + result);


// _________________________________________ QUESTION 11 _________________________________________ //

var currentYear = 2025;
var birthYear = 2004;

var age1 = currentYear - birthYear;
var age2 = age1 - 1;

document.write(" They are either " + age1 + " or " + age2 + " years old");


// _________________________________________ QUESTION 12 _________________________________________ //

var radius = 20;
var pi = 3.142;

var circumference = 2 * pi * radius;
var area = pi * radius * radius;

document.write(" The circumference is " + circumference);
document.write(" The area is " + area);


// _________________________________________ QUESTION 13 _________________________________________ //

var snack = "Chips";
var currentAge = 15;
var maxAge = 65;
var perDay = 3;

var totalSnacks = (maxAge - currentAge) * 365 * perDay;

document.write(" You will need " + totalSnacks + " " + snack + " to last you until age " + maxAge);
