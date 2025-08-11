import { 
  addStudent, 
  calculateAverage, 
  getAllAverages, 
  getTopPerformers, 
  getSummary, 
  updateScore, 
  printAllStudents 
} from './functions.js';

import { students } from './data.js';

// Start with the student data
let currentStudentsData = [...students];

console.log("🚀 Student Progress Tracker Started!");
console.log("=" .repeat(50));

console.log("\n1️⃣ Printing all students:");
printAllStudents(currentStudentsData);

console.log("\n2️⃣ Calculating average for student ID 24:");
calculateAverage(currentStudentsData, 24);

console.log("\n2️⃣ Calculating average for student ID 45:");
calculateAverage(currentStudentsData, 45);

console.log("\n3️⃣ Getting all student averages:");
getAllAverages(currentStudentsData);

console.log("\n4️⃣ Getting top performers (80+ average):");
getTopPerformers(currentStudentsData);

console.log("\n5️⃣ Getting class summary:");
getSummary(currentStudentsData);

console.log("\n6️⃣ Adding new student:");
currentStudentsData = addStudent(currentStudentsData, "Emma", [78, 82, 85]);

console.log("\n7️⃣ Updating student score:");
currentStudentsData = updateScore(currentStudentsData, 24, 1, 85);

console.log("\n8️⃣ Updated student list:");
printAllStudents(currentStudentsData);

console.log("\n9️⃣ Updated averages:");
getAllAverages(currentStudentsData);

console.log("\n🔟 Updated top performers:");
getTopPerformers(currentStudentsData);

console.log("\n" + "=" .repeat(50));
console.log("✅ All functions demonstrated successfully!");
