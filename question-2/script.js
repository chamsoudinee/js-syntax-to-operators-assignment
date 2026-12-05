/*
Question 2
Name: Chamsoudine Maina
Description: This program calculates item costs, discounts, VAT, payment notes,
rice stock, savings growth and operator results for a market shopping bill.
*/

// Section: prices and quantities
const riceUnitPrice = 75000; // const: the unit price remains fixed.
const riceQuantity = 2; // const: the customer buys a fixed quantity.
const tomatoesUnitPrice = 18500; // const: the unit price remains fixed.
const tomatoesQuantity = 3; // const: the customer buys a fixed quantity.
const palmOilUnitPrice = 4200; // const: the unit price remains fixed.
const palmOilQuantity = 5; // const: the customer buys a fixed quantity.
const garriUnitPrice = 6800; // const: the unit price remains fixed.
const garriQuantity = 4; // const: the customer buys a fixed quantity.

// Section: item costs
const riceCost = riceUnitPrice * riceQuantity;
const tomatoesCost = tomatoesUnitPrice * tomatoesQuantity;
const palmOilCost = palmOilUnitPrice * palmOilQuantity;
const garriCost = garriUnitPrice * garriQuantity;

// Section: subtotal, discount and VAT
let subtotal = 0;
subtotal += riceCost;
subtotal += tomatoesCost;
subtotal += palmOilCost;
subtotal += garriCost;

let amountAfterDiscount = subtotal;
amountAfterDiscount -= subtotal * 0.075;

let finalBill = amountAfterDiscount;
finalBill *= 1.075;

// Section: payment in NGN 1000 notes
const noteValue = 1000;
const notesNeeded = Math.ceil(finalBill / noteValue);
const changeGiven = (notesNeeded * noteValue) - finalBill;

// Section: rice stock
let riceStock = 20;
riceStock--;
riceStock--;
console.log("Remaining rice stock: " + riceStock);

// Section: savings with 12% yearly interest for 5 years
const initialSavings = 50000;
const savingsAfterFiveYears = initialSavings * (1.12 ** 5);

// Section: receipt built with string concatenation
console.log("=== MARKET SHOPPING RECEIPT (CONCATENATION) ===");
console.log("Rice (bag): " + riceQuantity + " x NGN " + riceUnitPrice + " = NGN " + riceCost);
console.log("Tomatoes (basket): " + tomatoesQuantity + " x NGN " + tomatoesUnitPrice + " = NGN " + tomatoesCost);
console.log("Palm Oil (litre): " + palmOilQuantity + " x NGN " + palmOilUnitPrice + " = NGN " + palmOilCost);
console.log("Garri (paint bucket): " + garriQuantity + " x NGN " + garriUnitPrice + " = NGN " + garriCost);
console.log("Subtotal: NGN " + subtotal);
console.log("Discount (7.5%): NGN " + (subtotal * 0.075));
console.log("Amount after discount: NGN " + amountAfterDiscount);
console.log("VAT (7.5%): NGN " + (amountAfterDiscount * 0.075));
console.log("Final bill: NGN " + finalBill);
console.log("Notes needed: " + notesNeeded);
console.log("Change: NGN " + changeGiven);
console.log("Remaining rice stock: " + riceStock);
console.log("Savings after 5 years: NGN " + savingsAfterFiveYears);

// Section: receipt built with template literals
console.log("=== MARKET SHOPPING RECEIPT (TEMPLATE LITERALS) ===");
console.log(`Rice (bag): ${riceQuantity} x NGN ${riceUnitPrice} = NGN ${riceCost}`);
console.log(`Tomatoes (basket): ${tomatoesQuantity} x NGN ${tomatoesUnitPrice} = NGN ${tomatoesCost}`);
console.log(`Palm Oil (litre): ${palmOilQuantity} x NGN ${palmOilUnitPrice} = NGN ${palmOilCost}`);
console.log(`Garri (paint bucket): ${garriQuantity} x NGN ${garriUnitPrice} = NGN ${garriCost}`);
console.log(`Subtotal: NGN ${subtotal}`);
console.log(`Discount (7.5%): NGN ${subtotal * 0.075}`);
console.log(`Amount after discount: NGN ${amountAfterDiscount}`);
console.log(`VAT (7.5%): NGN ${amountAfterDiscount * 0.075}`);
console.log(`Final bill: NGN ${finalBill}`);
console.log(`Notes needed: ${notesNeeded}`);
console.log(`Change: NGN ${changeGiven}`);
console.log(`Remaining rice stock: ${riceStock}`);
console.log(`Savings after 5 years: NGN ${savingsAfterFiveYears}`);

// Section: mixed operator expressions
const expressionOne = "5" + 3;
const expressionTwo = "5" - 3;
const expressionThree = "5" * "2";
const expressionFour = 5 + 3 + "2";
const expressionFive = "2" + 5 + 3;

console.log("expressionOne: " + expressionOne + " (" + typeof expressionOne + ")");
console.log("expressionTwo: " + expressionTwo + " (" + typeof expressionTwo + ")");
console.log("expressionThree: " + expressionThree + " (" + typeof expressionThree + ")");
console.log("expressionFour: " + expressionFour + " (" + typeof expressionFour + ")");
console.log("expressionFive: " + expressionFive + " (" + typeof expressionFive + ")");

/*
"5" + 3 produces "53" because + with a string performs string concatenation.
"5" - 3 produces 2 because - converts "5" to a number.
"5" * "2" produces 10 because * converts both strings to numbers.
5 + 3 + "2" produces "82": 5 + 3 becomes 8, then 8 is concatenated with "2".
"2" + 5 + 3 produces "253": "2" + 5 becomes "25", then "3" is concatenated.
*/

// Section: operator precedence
/*
The expression 10 + 4 * 3 ** 2 / 6 - 1 is solved in this order:
1. 3 ** 2 = 9 (exponentiation).
2. 4 * 9 = 36 (multiplication, which has equal left-to-right precedence with division).
3. 36 / 6 = 6 (division).
4. 10 + 6 = 16 (addition).
5. 16 - 1 = 15 (subtraction).
*/
const precedenceAnswer = 10 + 4 * 3 ** 2 / 6 - 1;
console.log("10 + 4 * 3 ** 2 / 6 - 1 = " + precedenceAnswer);
