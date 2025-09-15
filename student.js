//Student Management Program
//function-declaration, type conversion, logical operators, while loop, array
let students = [];

function createStudent() { 
  const name = prompt("Enter your name");
  if (!name) {
    alert("No name entered. Student not created.");
    return null;
  }

  const age = getValidAge();

  let marks;
  while (true) {
    const rawMarks = prompt("Enter your marks (0–100)");
    marks = Number(rawMarks);

    if (!isNaN(marks) && marks >= 0 && marks <= 100) {
      break;
    } else {
      alert("Please enter valid marks between 0 and 100!");
    }
  }

  const status = marks >= 50 ? "Pass" : "Fail";
  return { name, age, marks, status };
}

function getValidAge() {
  let age;
  while (true) {

    const rawAge = prompt("Enter your age");


    if (!rawAge) {
      alert("Age required!");
      continue;
    }

    age = Number(rawAge);
    if (!Number.isInteger(age)) {
      alert("Please enter a valid whole number!");
      continue;
    }

    if (age >= 18) {
      return age;
    } else {
      alert("You must be at least 18!");
    }
  }
}

// function expression
const addStudent = function(student) {
  if (!student) {
    console.log("No student to add.");
    return;
  }
  const exists = students.some(st => st.name === student.name);
  if (exists) {
    console.log("A student with that name already exists");
  } else {


     //push(array method)
    students.push(student); 
    console.log("added:", student.name); 


  }
};

// for loop
function calculateAverage(students) {
  if (students.length === 0) return 0;

  let total = 0;
  for (const student of students) {
    total += student.marks;
  }

  return total / students.length;
}


const student1 = createStudent();
addStudent(student1);

const student2 = createStudent();
addStudent(student2);

console.log("All students:", students);

const average = calculateAverage(students);
console.log("Average Score:", average);


// Key-Value-Entries for ALL students
if (students.length > 0) {
  students.forEach((student, index) => {
    console.log(`\nStudent ${index + 1}: ${student.name}`);
    console.log("Keys:", Object.keys(student));
    console.log("Values:", Object.values(student));
    console.log("Entries:", Object.entries(student));
  });
} else {
  console.log("No students available to show keys/values/entries.");
}






