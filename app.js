// Q1
function checkResult(marks1, marks2) {
    if (isNaN(marks1) || isNaN(marks2) || 
        marks1 < 0 || marks1 > 100 || 
        marks2 < 0 || marks2 > 100) {
        console.log("Error: Marks must be numeric and between 0 and 100.");
        return;
    }
    if (marks1 < 40 || marks2 < 40) {
        console.log("Result: Fail (Scored less than 40 in a subject)");
    } else {
        let average = (marks1 + marks2) / 2;
        let grade = "";

        if (average >= 75) {
            grade = "Excellent";
        } else if (average >= 60) {
            grade = "Good";
        } else if (average >= 50) {
            grade = "Pass";
        } else {
            grade = "Fail";
        }
        console.log(`Average: ${average}. Grade: ${grade}`);
        
        if (marks1 > 85 && marks2 > 85) {
            console.log("Outstanding Performance");
        }
    }
}
// Test cases
checkResult(90, 88); 
checkResult(35, 95);

//Q2
const storedUsername = "admin";
const storedPassword = "password123";
let loginAttempts = 0;

function login(username, password) {
    if (username !== storedUsername) {
        console.log("Access denied: Incorrect username.");
        return;
    }

    if (password !== storedPassword) {
        loginAttempts++;
        
        if (loginAttempts > 2) {
            console.log("Too many attempts.");
        } else {
            console.log("Incorrect Password.");
        }
    } else {
        if (loginAttempts === 0) {
            console.log("Login Successful – Welcome Back");
        } else {
            console.log("Login Successful.");
        }
        loginAttempts = 0; 
    }
}

// Test cases
login("wrongUser", "123"); // Incorrect username
login("admin", "wrongPass"); // Incorrect password
login("admin", "wrongPass"); // Incorrect password
login("admin", "wrongPass"); // Too many attempts
login("admin", "password123"); // Successful

//Q3
const inventory = {
    "Laptop": 5500,
    "Smartphone": 3500,
    "Headphones": 500,
    "Monitor": 4200
};

let totalBill = 0;

function purchaseProduct(productName) {
    if (!inventory.hasOwnProperty(productName)) {
        console.log("Product not available");
        return;
    }

    let price = inventory[productName];
    if (price > 4000) {
        console.log("Premium Product Selected");
    }

    totalBill += price;

    let discount = 0;
    if (totalBill > 5000) {
        discount = 0.15; 
    } else if (totalBill > 3000) {
        discount = 0.10; 
    }

    let finalAmount = totalBill - (totalBill * discount);

    console.log(`Product: ${productName} | Price: ${price}`);
    console.log(`Total Bill before discount: ${totalBill}`);
    console.log(`Discount applied: ${discount * 100}%`);
    console.log(`Final Bill Amount: ${finalAmount.toFixed(2)}`);
}

// Test cases
purchaseProduct("Laptop");      
purchaseProduct("Unknown Item"); 

//Q4
function trackWorkHours(hours) {
    if (isNaN(hours) || hours < 0 || hours > 24) {
        console.log("Error: Invalid input. Please enter hours between 0 and 24.");
        return;
    }

    let status = "";
    if (hours >= 8) {
        status = "Completed a full working day";
    } else if (hours >= 4 && hours <= 7) {
        status = "Partially present";
    } else {
        status = "Absent";
    }

    let overtimeMsg = "";
    if (hours > 10) {
        overtimeMsg = " - Overtime Detected";
    }

    console.log(`Hours worked: ${hours}`);
    console.log(`Status: ${status}${overtimeMsg}`);
}

// Test cases
trackWorkHours(12); // Full day + Overtime
trackWorkHours(5);  // Partially present
trackWorkHours(2);  // Absent
trackWorkHours(25); // Error message


//Q5
function checkPasswordStrength(password) {
    if (password.length < 6) {
        console.log("Weak Password");
    } else {
        const hasLetters = /[a-zA-Z]/.test(password);
        const hasNumbers = /[0-9]/.test(password);

        if (hasLetters && hasNumbers) {
            console.log("Strong Password"); 
        } else if (hasLetters) {
            console.log("Medium Password");         }
    }

    if (password.includes("123")) {
        console.log("Warning: Avoid common patterns");
    }
}

// Test cases
checkPasswordStrength("abc");      // Weak Password
checkPasswordStrength("abcdef");   // Medium Password
checkPasswordStrength("abc1234");  // Strong Password + Warning

//Q6
let currentBalance = 50000; 
function depositMoney(amount) {
    if (amount <= 0 || isNaN(amount)) {
        console.log("Error: Deposit must be a positive number. Processing stopped.");
        return;
    }

    currentBalance += amount;

    if (amount > 20000) {
        console.log("Large Deposit Detected");
    }

    if (currentBalance > 100000) {
        console.log("High Account Balance");
    }

    console.log(`Update: Deposit of ${amount} successful.`);
    console.log(`New Balance: ${currentBalance}`);
}

// Test cases
depositMoney(-500);    // Error message
depositMoney(25000);   // Large Deposit Detected
depositMoney(30000);   // High Account Balance (if total > 100,000)

//Q7
function checkAttendance(daysPresent) {
    const totalDays = 30;

    if (daysPresent < 0 || daysPresent > totalDays || isNaN(daysPresent)) {
        console.log("Error: Invalid number of days. Please enter a value between 0 and 30.");
        return;
    }

    let percentage = (daysPresent / totalDays) * 100;

    let status = "";
    if (percentage >= 75) {
        status = "Eligible";
    } else if (percentage >= 50) {
        status = "Warning";
    } else {
        status = "Not Eligible";
    }

    console.log(`Attendance: ${percentage.toFixed(1)}% - Status: ${status}`);

    if (percentage === 100) {
        console.log("Perfect Attendance");
    }
}

// Test cases
checkAttendance(30); 
checkAttendance(20); 
checkAttendance(10); 

//Q8
const mobileBrands = ["Samsung", "Apple", "Google", "Xiaomi"];
const brandPrices = {
    "Samsung": 60000,
    "Apple": 90000,
    "Google": 45000,
    "Xiaomi": 15000
};

function selectBrand(brandName) {
    let brandIndex = mobileBrands.indexOf(brandName);

    if (brandIndex === -1) {
        console.log("Brand not available");
        return;
    }

    let price = brandPrices[brandName];
    console.log(`Brand: ${brandName} | Price: ${price}`);

    if (price > 50000) {
        console.log("High-End Device");
    } else if (price >= 20000) {
        console.log("Mid-Range Device");
    } else {
        console.log("Budget Device");
    }

    if (brandIndex === 0) {
        console.log("Top Selling Brand");
    }
}

// Test cases
selectBrand("Samsung"); 
selectBrand("Google");  
selectBrand("Nokia");   

//Q9 
function startQuiz() {
    const answers = ["paris", "8", "jupiter"];
    let score = 0;

    let q1 = prompt("Question 1: What is the capital of France?");
    if (q1 && q1.toLowerCase() === answers[0]) score++;

    let q2 = prompt("Question 2: What is 2 + 6?");
    if (q2 && q2.toLowerCase() === answers[1]) score++;

    let q3 = prompt("Question 3: What is the largest planet?");
    if (q3 && q3.toLowerCase() === answers[2]) score++;

    if (score === 3) {
        console.log("Excellent Performance");
        console.log("Perfect Score");
    } else if (score === 2) {
        console.log("Good Job");
    } else if (score === 1) {
        console.log("Needs Improvement");
    } else {
        console.log("Try Again");
    }

    console.log(`Final Score: ${score}/3`);
}
startQuiz();

//Q10
function calculateGroceryBill(p1, p2, p3) {
    const prices = [p1, p2, p3];
    let total = 0;
    let expensiveItemFound = false;

    for (let price of prices) {
        if (price <= 0 || isNaN(price)) {
            console.log("Error: Invalid price detected. System stopped.");
            return;
        }
        
        if (price > 2000) {
            expensiveItemFound = true;
        }
        
        total += price;
    }

    if (expensiveItemFound) {
        console.log("Expensive Item Included");
    }

    let discountRate = 0;
    if (total > 5000) {
        discountRate = 0.15; 
    } else if (total > 3000) {
        discountRate = 0.10; 
    }

    let discountAmount = total * discountRate;
    let finalBill = total - discountAmount;

    console.log(`Subtotal: ${total}`);
    console.log(`Discount Applied: ${discountRate * 100}%`);
    console.log(`Final Bill: ${finalBill.toFixed(2)}`);
}

// Test cases
calculateGroceryBill(2500, 1000, 2000); 
calculateGroceryBill(500, 800, 1200);   
calculateGroceryBill(-10, 500, 600);    

