// let test1 = "4"
// let task2 = 4;
// if (test1 === task2) {
//   console.log('its okay')
// }
// else {
//   console.log('not okay')
// }
// if (test1 == task2) {
//   console.log('its okay string and number')
// }
// else {
//   console.log('not okay string and number')
// };

// 0
// if(isRaining) {
//   console.log('take an umbrella')
// }
// else {
//   console.log('no need for an umbrella')
// }

// let stock = 0;
// if (stock === 0) {
//   console.log('out of stock')
// };

// let number = 10;
// if (number > 0) {
//   console.log('positive number')
// }
// else if (number < 0) {
//   console.log('negative number')
// }
// else {
//   console.log('zero')
// }

// const year = 2027;
// if (year % 4 === 0) {
//   console.log('leap year')
// }
// else {
//   console.log('not a leap year')
// };

// let speed = 100;
// if (speed>80) {
//   console.log('over speed limit')
// }else {
//   console.log('within speed limit')
// }

// let age = 18;
// if (age >= 18) {
//   console.log('has ticket');
// }
// else {
//   console.log('does not have ticket');
// }

// let isweekend = true;
// let isHoliday = false;
// if(isweekend || isHoliday) {
//   console.log('no work today')
// }

// const marks = 85;
// let grade;
// if (marks > 85) {
//   grade = 'A+'
// } else if (marks > 75) {
//   grade = 'A'
// } else if (marks > 65) {
//   grade = 'B'
// } else if (marks > 55) {
//   grade = 'C'
// } else {
//   grade = 'F'
// }
// console.log(grade)

// const bmi = 22.5;
// let category;
// if (bmi < 18.5) {
//   category = 'Underweight'
// }else if(bmi < 24.9) {
//   category = 'Normal weight'
// }else if(bmi < 29.9) {
//   category = 'Overweight'
// }else {
//   category = 'Obese'
// }
// console.log(category)


// const month = 7;
// let season;
// if (month === 12 || month === 1 || month === 2) {
//   season = 'Winter';
// }
// else if (month>= 3&& month <= 5) {
//   season = 'Spring';
// }
// else if (month >=6 && month <= 8) {
//   season = 'Summer';
// } else if(month >= 9 && month <= 11) {
//   season = 'Autumn';
// }else {
//   season = 'Invalid month';
// }
// console.log(season);

// const isLoggedIn = true;
// const isAdmin = false;
// if (isLoggedIn) {
//   if (isAdmin) {
//     console.log('Welcome, Admin!');
//   }
// }else {
//   console.log('Please log in.');
// }

// const number1 = 10;
// const result = (number1 % 2 ===0)?'even':'odd';
// console.log(result)

// const age1 = 20;
// const dterminedage = (age1 >= 18) ? 'adult' : 'minor';
// console.log(dterminedage)
// const price = 1001;
// const pricecategory = (price > 1000) ? 'expensive' : 'affordable';
// console.log(pricecategory)

const haspermission = true;
if(!haspermission) {
  console.log('Access denied');
} 
else {
  console.log('Access granted');
}

const isOnline = false;
if(!isOnline) {
  console.log('User is offline');
} else {
  console.log('User is online');
}

let cart = 1500;
let user = 'member';
let discountRate=0; 

if(cart > 1000 && user === 'member') {
 discountRate=20
}else if (cart > 1000) {
  discountRate = 10;
}
  if (discountRate>0) {
    let discount = cart * discountRate / 100;
    let result = cart - discount;
    console.log(`You have a discount of ${discount}. Your total is ${result}`);
  } else {
    console.log('No discount applied. Your total is ' + cart);
  }

// const isLoggedIn = true;
// const password = 'admin123';
// const username = 'admin';
//   if(isLoggedIn && username === 'admin' && password === 'admin123') {
//     console.log('Welcome, Admin!');
// }
  
const userName = 'admin';
const userPassword = 'admin123';

const adminUserName = 'admin';
const adminPassword = 'admin123';
const userUserName = 'user';
const userUserPassword = 'user123';
const  isAdminLoggedIn = (userName === adminUserName && userPassword === adminPassword);
const isUserLoggedin = (userName === userUserName && userPassword === userUserPassword);
const isLoggedIn = isAdminLoggedIn || isUserLoggedin;
if(!isLoggedIn) {
  console.log('Access denied. Please log in.');
}
else {
 const toastNotification= isAdminLoggedIn?'welcome,Admin!':"welcome,User!";
 console.log(toastNotification)
}

