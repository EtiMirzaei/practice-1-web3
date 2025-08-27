let num1 = +prompt("please write  first number:");
let num2 = +prompt("please write  second number:");
let num3 = +prompt("please write third number:");

if (num1 >= num2) {
    if (num1 >= num3) {
              document.write(`<h1>The largest number is ${num1}</h1>`);
    } else {
          document.write(`<h1>The largest number is ${num3}</h1>`);
    }
} else {
    if (num2 >= num3) {
         document.write(`<h1>The largest number is ${num2}</h1>`);
    } else {
         document.write(`<h1>The largest number is ${num3}</h1>`);
    }
}

