// -------------------- Task 1: Student Registration Form --------------------
let studentName = prompt("Enter Student Name");
let department = prompt("Enter Department");
let age = prompt("Enter Age");

console.log(`
Welcome ${studentName}
Department: ${department}
Age: ${age}
`);

// -------------------- Task 2: ATM Withdrawal System --------------------
let balance = 10000;

let amount = Number(prompt("Enter Withdrawal Amount"));

if(amount >= 100 && amount <= balance){

    console.log("Transaction Successful");

}else{

    console.log("Insufficient Balance");

}

// -------------------- Task 3: Swiggy Discount Checker --------------------
let orderAmount = Number(prompt("Enter order amount:"));

let result = (orderAmount > 499) 
    ? "Free Delivery Available " 
    : "Delivery Charges Applied ";

console.log(result);


// -------------------- Task 4: Instagram Login System --------------------
let username = prompt("Enter username:");

if (username === "admin") {
    let password = prompt("Enter password:");
    
    if (password === "1234") {
        console.log("Login Successful");
    } else {
        console.log("Wrong Password");
    }

} else {
    console.log("Invalid Username");
}


// -------------------- Task 5: Traffic Signal System --------------------
let signal = prompt("Enter signal (red/yellow/green):");

switch(signal.toLowerCase()) {
    case "red":
        console.log("STOP");
        break;
    case "yellow":
        console.log("READY");
        break;
    case "green":
        console.log("GO");
        break;
    default:
        console.log("Invalid Signal");
}


// -------------------- Task 6: Employee Salary Calculator --------------------
function salaryCalculation(basic, bonus) {
    return basic + bonus;
}

let totalSalary = salaryCalculation(25000, 5000);
console.log(totalSalary);


// -------------------- Task 7: E-Commerce Cart Total --------------------
let prices = [100, 200, 300, 400];
let total = 0;

for (let i = 0; i < prices.length; i++) {
    total = total + prices[i];
}

let average = total / prices.length;

console.log("Total Price:", total);
console.log("Average Price:", average);


// -------------------- Task 8: WhatsApp Contact Book --------------------
const contact = {
    name: "Naveen",
    phone: "9876543210",
    status: "Available"
};

for (let key in contact) {
    console.log(key + " : " + contact[key]);
}


// -------------------- Task 9: Movie Ticket Booking --------------------
function payment() {
    console.log("Payment Successful");
}

function bookTicket(callback) {
    console.log("Ticket Booked");
    callback();
}

bookTicket(payment);


// -------------------- Task 10: Food Delivery Time Tracker --------------------
function* deliveryStatus() {
    yield "Order Confirmed";
    yield "Preparing Food";
    yield "Out for Delivery";
    yield "Delivered";
}

const order = deliveryStatus();

console.log(order.next().value);
console.log(order.next().value);
console.log(order.next().value);
console.log(order.next().value);