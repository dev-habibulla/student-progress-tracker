import { students } from './data.js';

export function addStudent(currentStudents, name = null, scores = null) {
  if (!name || !scores) {
    console.log("Please provide both name and scores array");
    return currentStudents;
  }
  
  // Find biggest ID and add 1
  const maxId = Math.max(...currentStudents.map(student => student.id));
  const newId = maxId + 1;
  
  const newStudent = { id: newId, name, scores };
  const updatedStudents = [...currentStudents, newStudent];
  
  console.log(`${name} has been added with ID ${newId}`);
  return updatedStudents;
}

export function calculateAverage(currentStudents, studentId = null) {
  if (!studentId) {
    console.log("Please provide a student ID");
    return null;
  }
  
  const student = currentStudents.find(s => s.id === studentId);
  
  if (!student) {
    console.log("Student not found");
    return null;
  }
  
  const { name, scores } = student;
  // Add scores together and divide by how many there are
  const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
  
  console.log(`${name}'s average score is ${average}`);
  return average;
}

export function getAllAverages(currentStudents) {
  console.log("📈 Student Averages:");
  
  const averages = currentStudents.map(student => {
    const { name, scores } = student;
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    return { name, average };
  });
  
  averages.forEach(({ name, average }) => {
    console.log(`${name}: ${average}`);
  });
  
  return averages;
}

export function getTopPerformers(currentStudents) {
  console.log("Top Performers (80+ average):");
  
  // Get students who have 80 or more average
  const topPerformers = currentStudents.filter(student => {
    const { scores } = student;
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    return average >= 80;
  });
  
  topPerformers.forEach(student => {
    const { name, scores } = student;
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    console.log(`• ${name} - Average: ${average}`);
  });
  
  return topPerformers;
}

export function getSummary(currentStudents) {
  console.log("📊 Class Summary:");
  
  const totalStudents = currentStudents.length;
  
  // Add all the scores together
  const totalScores = currentStudents.reduce((sum, student) => {
    const studentTotal = student.scores.reduce((s, score) => s + score, 0);
    return sum + studentTotal;
  }, 0);
  
  const totalTests = currentStudents.reduce((sum, student) => sum + student.scores.length, 0);
  const overallAverage = totalScores / totalTests;
  
  const averages = currentStudents.map(student => {
    const { name, scores } = student;
    const average = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    return { name, average };
  });
  
  // Find who has the highest average
  const highest = averages.reduce((max, current) => 
    current.average > max.average ? current : max
  );
  
  // Find who has the lowest average
  const lowest = averages.reduce((min, current) => 
    current.average < min.average ? current : min
  );
  
  console.log(`Total Students: ${totalStudents}`);
  console.log(`Overall Average: ${overallAverage}`);
  console.log(`Highest Average: ${highest.average} (${highest.name})`);
  console.log(`Lowest Average: ${lowest.average} (${lowest.name})`);
  
  return {
    totalStudents,
    overallAverage,
    highest,
    lowest
  };
}

export function updateScore(currentStudents, studentId = null, scoreIndex = null, newScore = null) {
  if (!studentId || scoreIndex === null || !newScore) {
    console.log("Please provide studentId, scoreIndex, and newScore");
    return currentStudents;
  }
  
  const studentIndex = currentStudents.findIndex(s => s.id === studentId);
  
  if (studentIndex === -1) {
    console.log("Student not found");
    return currentStudents;
  }
  
  const student = currentStudents[studentIndex];
  const { name, scores } = student;
  
  if (scoreIndex < 0 || scoreIndex >= scores.length) {
    console.log("Invalid score index");
    return currentStudents;
  }
  
  // Copy the scores and change the one we want
  const updatedScores = [...scores];
  updatedScores[scoreIndex] = newScore;
  
  const updatedStudent = { ...student, scores: updatedScores };
  
  // Put the student back in the list
  const updatedStudents = [
    ...currentStudents.slice(0, studentIndex),
    updatedStudent,
    ...currentStudents.slice(studentIndex + 1)
  ];
  
  console.log(`${name}'s score updated. New scores: [${updatedScores.join(', ')}]`);
  return updatedStudents;
}

export function printAllStudents(currentStudents) {
  console.log("📋 All Students:");
  
  for (const student of currentStudents) {
    const { id, name, scores } = student;
    console.log(`${name} (ID: ${id}) - Scores: [${scores.join(', ')}]`);
  }
}
