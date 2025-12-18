var multiArray = [];var matrix = [
  [0, 1, 2, 3],
  [1, 0, 1, 2],
  [2, 1, 0, 1]
];

for (var i = 0; i < matrix.length; i++) {
  document.write(matrix[i].join(" ") + "<br>");
}
for (var i = 1; i <= 10; i++) {
  document.write(i + "<br>");
}
var tableNum = +prompt("Enter table number:");
var length = +prompt("Enter table length:");

for (var i = 1; i <= length; i++) {
  document.write(tableNum + " x " + i + " = " + (tableNum * i) + "<br>");
}
var fruits = ["apple", "banana", "mango", "orange", "strawberry"];

for (var i = 0; i < fruits.length; i++) {
  document.write("Element at index " + i + " is " + fruits[i] + "<br>");
}
for (var i = 1; i <= 15; i++) {
  document.write(i + ", ");
}
for (var i = 10; i >= 1; i--) {
  document.write(i + ", ");
}
for (var i = 0; i <= 20; i += 2) {
  document.write(i + ", ");
}
for (var i = 1; i < 20; i += 2) {
  document.write(i + ", ");
}
for (var i = 2; i <= 20; i += 2) {
  document.write(i + "k, ");
}
var items = ["cake", "apple pie", "cookie", "chips", "patties"];
var userInput = prompt("Enter item to search").toLowerCase();
var found = false;

for (var i = 0; i < items.length; i++) {
  if (items[i] === userInput) {
    found = true;
    document.write(userInput + " is found at index " + i);
    break;
  }
}

if (!found) {
  document.write(userInput + " is not found in the list");
}
var A = [24, 53, 78, 91, 12];
var largest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] > largest) {
    largest = A[i];
  }
}

document.write("Largest number is: " + largest);
var A = [24, 53, 78, 91, 12];
var smallest = A[0];

for (var i = 1; i < A.length; i++) {
  if (A[i] < smallest) {
    smallest = A[i];
  }
}

document.write("Smallest number is: " + smallest);
for (var i = 5; i <= 100; i += 5) {
  document.write(i + ", ");
}
