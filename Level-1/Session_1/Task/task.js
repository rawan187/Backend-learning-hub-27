/*
task 13
multi-line comment
multi-line comment
multi-line comment
*/

/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================
let studentName = "Ahmed";
const pizzaFlavor = "pepperoni";



// ==========================================
// 2️⃣ Data Types
// ==========================================
let hungerLevel =10;
let isPizzaHot = true;
let deliveryAddress = "Cairo, Egypt";

console.log(typeof hungerLevel); // number
console.log(typeof isPizzaHot); // boolean 
console.log(typeof deliveryAddress); // string

// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================
let total = "85";
let flag = true;
let result = Number(total) + 15 + flag; 

console.log(result); // 101



// ==========================================
// 4️⃣ Basic Operators
// ==========================================
let pizzaCost = Number(total);
let tip =15;
let totalBill = pizzaCost + tip;
let minutesWaiting = 45+15;

console.log("Total Bill: " + totalBill); 
console.log("Minutes Waiting: " + minutesWaiting); 

if(minutesWaiting % 2 === 0){
  console.log("Even So The pizza is still hot!");
}
else{
  console.log("Odd So The pizza is cold!");
}

// ==========================================
// 5️⃣ Operator Precedence
// ==========================================
console.log("without parentheses: " +( 2 + 3 * 4 - 1)); // without parentheses
console.log("with parentheses: " + ((2 + 3) * (4 - 1))); // with parentheses

// ==========================================
// 6️⃣ If / Else Statements
// ==========================================
if(isPizzaHot && hungerLevel > 7){
    console.log("OPEN THE DOOR AND SPRINT");
}
else if(hungerLevel > 5 && hungerLevel <= 7){
    console.log("Walk, you have dignity");
}
else{
    console.log("Order sushi next time");
}
// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================
let x = hungerLevel > 5; // Expression produces a value (true or false)
console.log(x); // true

if (hungerLevel > 8) {  //statement that contains expressions and do action
  console.log("Ahmed is starving!");
}



// ==========================================
// 8️⃣ Strings
// ==========================================
console.log(pizzaFlavor.toUpperCase()); 
console.log(pizzaFlavor.length);
console.log(pizzaFlavor.includes("pepper")); 



// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`Hello ${studentName}, your ${pizzaFlavor} pizza is on its way,the total bill is ${totalBill} and it will arrive in ${minutesWaiting} minutes.`);



// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["cheese", "pepperoni", "mushrooms"];
let order = {
    customer: studentName,
    flavor: pizzaFlavor,
    isDelivered: false,
}

// after deliver
order.isDelivered = true;

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================
//single-line comment for task 13
function calculateTotal1(pizzaCost, tip) {
    return pizzaCost + tip;
}
console.log("from regular function " + calculateTotal1(85, 15));

let calculateTotal2 = (pizzaCost, tip) => pizzaCost + tip;
console.log("from arrow function " + calculateTotal2(85, 15)); 

// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================
let stops = ["Ahmed", "Sara", "Mona", "Tarek"];
for (let i = 0; i < stops.length; i++) {
    console.log(`Delivering to ${stops[i]}...`);
    if(stops[i] === "Ahmed") 
        break;
}



// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
