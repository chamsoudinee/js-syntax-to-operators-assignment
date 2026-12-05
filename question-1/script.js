/*
Question 1
Name: Chamsoudine Maina
Description: This program builds a student ID card and demonstrates JavaScript variables,
data types, reassignment, template output and constant reassignment errors.
*/

// Section: student details
const fullName = "Chamsoudine Maina"; // const: name does not change.
const matricNumber = "3285786925"; // const: matric number is permanent.
const department = "Computer Science"; // const: department does not change.
let level = "100"; // let: level can increase.
let age = 21; // let: age can change.
let isFinalYear = false; // let: status can change.
const favouriteCourseOne = "HTML"; // const: favourite course.
const favouriteCourseTwo = "CSS"; // const: favourite course.
const favouriteCourseThree = "JAVA SCRIPT"; // const: favourite course.
let undefinedValue; // let: value is currently missing.

// Section: old and new values
const oldLevel = level; // const: this stores an unchanged copy of the old value.
level = "200"; // let reassignment: the level is updated.
console.log("level old: " + oldLevel);
console.log("level new: " + level);

// Section: web page ID card
const idCardElement = document.getElementById("idCard"); // const: this page element will not be reassigned.
idCardElement.innerHTML =
    "<h1>Student ID Card</h1>" +
    "<p>Full Name: " + fullName + "</p>" +
    "<p>Matric Number: " + matricNumber + "</p>" +
    "<p>Department: " + department + "</p>" +
    "<p>Level: " + level + "</p>" +
    "<p>Age: " + age + "</p>" +
    "<p>Final Year: " + isFinalYear + "</p>" +
    "<p>Favourite Courses: " + favouriteCourseOne + ", " +
        favouriteCourseTwo + ", " + favouriteCourseThree + "</p>";

// Section: data type output
console.log("fullName: " + fullName + " (" + typeof fullName + ")");
console.log("matricNumber: " + matricNumber + " (" + typeof matricNumber + ")");
console.log("department: " + department + " (" + typeof department + ")");
console.log("level: " + level + " (" + typeof level + ")");
console.log("oldLevel: " + oldLevel + " (" + typeof oldLevel + ")");
console.log("age: " + age + " (" + typeof age + ")");
console.log("isFinalYear: " + isFinalYear + " (" + typeof isFinalYear + ")");
console.log("favouriteCourseOne: " + favouriteCourseOne + " (" + typeof favouriteCourseOne + ")");
console.log("favouriteCourseTwo: " + favouriteCourseTwo + " (" + typeof favouriteCourseTwo + ")");
console.log("favouriteCourseThree: " + favouriteCourseThree + " (" + typeof favouriteCourseThree + ")");
console.log("undefinedValue: " + undefinedValue + " (" + typeof undefinedValue + ")");
console.log("idCardElement: " + idCardElement + " (" + typeof idCardElement + ")");

// Section: welcome message
window.alert("Welcome to the Student ID Card, " + fullName + "!");

/*
The const reassignment below causes an error because const creates a binding that
cannot be assigned a new value after its initial declaration.
Exact console error: Uncaught TypeError: Assignment to constant variable.
*/
fullName = "Changed Name";
