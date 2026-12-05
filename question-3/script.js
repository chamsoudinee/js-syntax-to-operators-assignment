/*
Question 3
Name: Chamsoudine Maina
Description: This program checks three students against every scholarship rule,
displays eligibility with ternary operators and compares loose and strict equality.
*/

// Section: student details
const studentOne = {
    name: "Ada Okafor",
    age: 21,
    cgpa: 3.8,
    nationalCompetitionWinner: false,
    hasOtherScholarship: false,
    state: "Anambra"
};

const studentTwo = {
    name: "Bola Yusuf",
    age: 27,
    cgpa: 3.2,
    nationalCompetitionWinner: false,
    hasOtherScholarship: false,
    state: "Lagos"
};

const studentThree = {
    name: "Chidi Nwosu",
    age: "19",
    cgpa: 3.6,
    nationalCompetitionWinner: false,
    hasOtherScholarship: false,
    state: "Enugu"
};

// Section: separate rule checks for Student 1
const studentOneAgeRule = studentOne.age >= 16 && studentOne.age <= 25;
const studentOneAcademicRule = studentOne.cgpa >= 3.5 || studentOne.nationalCompetitionWinner === true;
const studentOneNoScholarshipRule = studentOne.hasOtherScholarship !== true;
const studentOneRegionRule =
    studentOne.state === "Anambra" || studentOne.state === "Enugu" ||
    studentOne.state === "Ebonyi" || studentOne.state === "Abia" ||
    studentOne.state === "Imo" || studentOne.state === "Delta" ||
    studentOne.state === "Edo" || studentOne.state === "Rivers" ||
    studentOne.state === "Akwa Ibom" || studentOne.state === "Cross River" ||
    studentOne.state === "Bayelsa";

const studentOneEligible =
    studentOneAgeRule &&
    studentOneAcademicRule &&
    studentOneNoScholarshipRule &&
    studentOneRegionRule;

// Section: separate rule checks for Student 2
const studentTwoAgeRule = studentTwo.age >= 16 && studentTwo.age <= 25;
const studentTwoAcademicRule = studentTwo.cgpa >= 3.5 || studentTwo.nationalCompetitionWinner === true;
const studentTwoNoScholarshipRule = studentTwo.hasOtherScholarship !== true;
const studentTwoRegionRule =
    studentTwo.state === "Anambra" || studentTwo.state === "Enugu" ||
    studentTwo.state === "Ebonyi" || studentTwo.state === "Abia" ||
    studentTwo.state === "Imo" || studentTwo.state === "Delta" ||
    studentTwo.state === "Edo" || studentTwo.state === "Rivers" ||
    studentTwo.state === "Akwa Ibom" || studentTwo.state === "Cross River" ||
    studentTwo.state === "Bayelsa";

const studentTwoEligible =
    studentTwoAgeRule &&
    studentTwoAcademicRule &&
    studentTwoNoScholarshipRule &&
    studentTwoRegionRule;

// Section: separate rule checks for Student 3
const studentThreeAgeRule = studentThree.age >= 16 && studentThree.age <= 25;
const studentThreeAcademicRule = studentThree.cgpa >= 3.5 || studentThree.nationalCompetitionWinner === true;
const studentThreeNoScholarshipRule = studentThree.hasOtherScholarship !== true;
const studentThreeRegionRule =
    studentThree.state === "Anambra" || studentThree.state === "Enugu" ||
    studentThree.state === "Ebonyi" || studentThree.state === "Abia" ||
    studentThree.state === "Imo" || studentThree.state === "Delta" ||
    studentThree.state === "Edo" || studentThree.state === "Rivers" ||
    studentThree.state === "Akwa Ibom" || studentThree.state === "Cross River" ||
    studentThree.state === "Bayelsa";

const studentThreeEligible =
    studentThreeAgeRule &&
    studentThreeAcademicRule &&
    studentThreeNoScholarshipRule &&
    studentThreeRegionRule;

// Section: ternary failure messages
const studentOneStatus = studentOneEligible ? "ELIGIBLE" : "NOT ELIGIBLE";
const studentOneFailure =
    studentOneEligible ? "" :
    !studentOneAgeRule ? "Age is outside 16-25" :
    !studentOneAcademicRule ? "CGPA is below 3.5 and no national competition win" :
    !studentOneNoScholarshipRule ? "Student is already on another scholarship" :
    "State of origin is outside South East/South South";

const studentTwoStatus = studentTwoEligible ? "ELIGIBLE" : "NOT ELIGIBLE";
const studentTwoFailure =
    studentTwoEligible ? "" :
    !studentTwoAgeRule ? "Age is outside 16-25" :
    !studentTwoAcademicRule ? "CGPA is below 3.5 and no national competition win" :
    !studentTwoNoScholarshipRule ? "Student is already on another scholarship" :
    "State of origin is outside South East/South South";

const studentThreeStatus = studentThreeEligible ? "ELIGIBLE" : "NOT ELIGIBLE";
const studentThreeFailure =
    studentThreeEligible ? "" :
    !studentThreeAgeRule ? "Age is outside 16-25" :
    !studentThreeAcademicRule ? "CGPA is below 3.5 and no national competition win" :
    !studentThreeNoScholarshipRule ? "Student is already on another scholarship" :
    "State of origin is outside South East/South South";

// Section: display on web page
const resultsElement = document.getElementById("results");
resultsElement.innerHTML =
    "<p>" + studentOne.name + ": " + studentOneStatus +
        (studentOneEligible ? "" : " - Failed: " + studentOneFailure) + "</p>" +
    "<p>" + studentTwo.name + ": " + studentTwoStatus +
        (studentTwoEligible ? "" : " - Failed: " + studentTwoFailure) + "</p>" +
    "<p>" + studentThree.name + ": " + studentThreeStatus +
        (studentThreeEligible ? "" : " - Failed: " + studentThreeFailure) + "</p>";

// Section: loose and strict equality comparisons
const looseComparison = 20 == "20";
const strictComparison = 20 === "20";
const looseNotEqual = 0 != false;
const strictNotEqual = 0 !== false;

console.log("20 == \"20\": " + looseComparison);
console.log("20 === \"20\": " + strictComparison);
console.log("0 != false: " + looseNotEqual);
console.log("0 !== false: " + strictNotEqual);

/*
== converts data types before comparing, so 20 equals "20".
=== compares both value and type, so 20 does not equal "20".
!= applies type conversion, so 0 does not differ from false.
!== compares value and type, so 0 differs from false.
=== should be used for student details because names and regions must match exactly;
type-coercion rules could otherwise allow a number or string with the same appearance
to pass as the same data, and !== avoids treating false and 0 as identical.
*/

// Section: string age demonstration
console.log("Student 3 age: " + studentThree.age);
console.log("Student 3 age type: " + typeof studentThree.age);
console.log("Student 3 is exactly age 19: " + (studentThree.age === 19));
console.log("Student 3 loose age rule result: " + studentThreeAgeRule);
console.log("Student 3 final eligibility: " + studentThreeStatus);

/*
Although the string "19" passes the numeric age range comparisons because JavaScript
converts it for >= and <=, strict comparison with 19 returns false. This proves that
typeof studentThree.age is "string" and that storing numeric ages as strings is unsafe.
*/

// Section: summary using only operators
const eligibleCount =
    (studentOneEligible === true) +
    (studentTwoEligible === true) +
    (studentThreeEligible === true);

resultsElement.innerHTML +=
    "<p>Eligible students: " + eligibleCount + " of 3</p>";
console.log("Eligible students: " + eligibleCount + " of 3");
