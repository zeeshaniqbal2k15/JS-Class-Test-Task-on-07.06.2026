
// Task 01
// Write a program that takes a string from the user and Converts it to uppercase,
// Counts the number of characters, Replaces all spaces with underscores (_).

// var string = prompt("Enter any string")
// var upperCase = string.toUpperCase()
// var countNum = string.length
// var replace = upperCase.replace(/ /g, "_")

// document.write("Your typed string is : "+ string + "<br/>After convert the strinf into upper case : "+upperCase+"<br/>Counts the number character : "+countNum+"<br/>Replace all spaces with underscores : "+ replace)


// Task 02
// Find the fictorial of a number using a loop.
// Example: 5! = 5 × 4 × 3 × 2 × 1 = 120

var input = +prompt("Enter the number for fraction")
document.write("User input for fraction from 1 to 5 is : "+input)

for (var i = 5; i >0; i--) {
    var output = i*input;
    document.write("<br/>Output of fraction multiply numbers from 1 to 5 is : "+output);
}


// Task 03
// Write a program that takes a decimal number from the user and Rounds it to the nearest integer,
// Rounds it to 2 decimal places.

// var userInput = +prompt("Enter a decimal number.");
// var num = parseFloat(userInput);

// if (num => 1) {
//     var roundOff = Math.round(num);
//     var twoDec = num.toFixed(2);

//     document.write("User input decimal number : "+userInput+"<br/>");
//     document.write("After round it into nearest integer : "+roundOff+"<br/>");
//     document.write("After round it to 2 decimal places : "+twoDec);
// } 
// else if(!num == 1) {
//     document.write("Please enter a valid number.");
// }
