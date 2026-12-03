let num1 = 3;
let num2 = 5;
let sum = num1 + num2;
let sub = num2 - num1;
let multi = num1 * num2;
let divid = num1 / num2;
let mud = num1 % num2;

document.write(`Sum of ${num1} and ${num2} is  ${sum} <br>`)
document.write(`Subtraction of ${num2} and ${num1} is  ${sub} <br>`)
document.write(`Multiplication of ${num1} and ${num2} is  ${multi} <br>`)
document.write(`Division of ${num1} and ${num2} is  ${divid} <br>`)
document.write(`Modulus of ${num1} and ${num2} is  ${mud} <br>`)

document.write(` <br>`)
document.write(` <br>`)

let num;
document.write(`Value after variable declaration is : ${num} <br>`)

num = 5;
document.write(`Initial value : ${num} <br>`)

num++;
document.write(`Value after increment is : ${num} <br>`)

num = num + 7;
document.write(`Value after addition is : ${num} <br>`)

num--;
document.write(`Value after decrement is : ${num} <br>`)

let reminder = num % 3;
document.write(`The remainder is : ${reminder} <br>`)

document.write(` <br>`)
document.write(` <br>`)

let ticket = 600;
let multiplay = ticket * 5;
document.write(`Total cost to buy 5 tickets to a movie is ${multiplay}PKR <br>`)

let number = 4;
document.write(`<h1>Table of ${number}</h1>`)

document.write(`${number} X 1 = ${number * 1}<br>`)
document.write(`${number} X 1 = ${number * 2}<br>`)
document.write(`${number} X 1 = ${number * 3}<br>`)
document.write(`${number} X 1 = ${number * 4}<br>`)
document.write(`${number} X 1 = ${number * 5}<br>`)
document.write(`${number} X 1 = ${number * 6}<br>`)
document.write(`${number} X 1 = ${number * 7}<br>`)
document.write(`${number} X 1 = ${number * 8}<br>`)
document.write(`${number} X 1 = ${number * 9}<br>`)
document.write(`${number} X 1 = ${number * 10}<br>`)

document.write(` <br>`)
document.write(` <br>`)

let celsius = 25;
let fahrenheit = (celsius * 9 / 5) + 32;
document.write(`${celsius}°C is ${fahrenheit}°F`)

document.write(`<br>`)

fahrenheit = 70
celsius = (fahrenheit - 32) * 5 / 9;
document.write(`${fahrenheit}°F is ${celsius}°C`)

document.write(` <br>`)
document.write(` <br>`)

let price1 = 650;
let price2 = 100;
let quantity1 = 3;
let quantity2 = 7;
let extraCharges = 100;
let total = (price1 * quantity1) + (price2 * quantity2) + extraCharges; 

document.write(`<h1>Shoping Cart</h1><br>`)

document.write(`Price of item 1 is ${price1}<br>`)
document.write(`Quantity of item 1 is ${quantity1}<br>`)
document.write(`Price of item 2 is ${price2}<br>`)
document.write(`Quantity of item 2 is ${quantity2}<br>`)
document.write(`Shoping Charges ${extraCharges}<br><br>`)

document.write(`Total cost of your order is ${total}`)

document.write(` <br>`)
document.write(` <br>`)

document.write(`<h1>Mark Sheet</h1><br>`)

let totalMarks = 980;
let obtainedMarks = 804;
let percentage = obtainedMarks/totalMarks*100;
document.write(`Total Marks : ${totalMarks}<br>`)
document.write(`Marks Obtained : ${obtainedMarks}<br>`)
document.write(`Percentage : ${percentage}%<br>`)

document.write(` <br>`)
document.write(` <br>`)

document.write(`<h1>Currency in PKR</h1><br>`)

let dollar = 10;
let riyal = 25;
let totalPKR = (dollar * 104.80) + (riyal * 28)

document.write(`Total currency in PKR : ${totalPKR}<br>`)

document.write(` <br>`)
document.write(` <br>`)

let numbers = 10;
let result = (numbers+5)*(numbers/2);

document.write(`${result}<br>`)

document.write(` <br>`)
document.write(` <br>`)

document.write(`<h1>The Age Calculater</h1><br>`)

let currentYear = 2016;
let birthYear = 1992;

let output = currentYear - birthYear;

document.write(`Current Year ${currentYear}<br> Birth Year ${birthYear}<br> Your Age is : ${output}`)

document.write(` <br>`)
document.write(` <br>`)

document.write(`<h1>The Geometrizer</h1><br>`)

let radius = 20
let pi = 3.142;
let circumference = 2 * pi * radius;
let area = pi * radius * radius;

document.write(`Radius of circle ${radius} <br>`);
document.write(`The circumference is ${circumference} <br>`);
document.write(`The area is ${area}`);

document.write(` <br>`)
document.write(` <br>`)

document.write(`<h1>The Lifetime supply calculater</h1><br>`)

let choclate = "Chocolatechip"
let currentAge = 15;
let maxAge = 65;
let astimateAmount = 3;
let remaingYear = maxAge - currentAge
let calculate = remaingYear * 365 * astimateAmount;

document.write(`Favorite Snack ${choclate}<br>`);
document.write(`Current Age ${currentAge}<br>`);
document.write(`Asstimetred Maximum Age ${maxAge}<br>`);
document.write(`Amount of snacks per day ${astimateAmount}<br>`);
document.write(`You will need ${total} ${choclate} to last you until the ripe old age of ${maxAge}<br>`);
