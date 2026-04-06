const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Fake database (for now)
let students = [
  { id: 1, name: "John", age: 20 },
  { id: 2, name: "Alice", age: 22 }
];

// ✅ GET all students
app.get('/students', (req, res) => {
  res.json(students);
});

// ✅ GET one student
app.get('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

// ✅ POST (add student)
app.post('/students', (req, res) => {
  const { id, name, age } = req.body;

  // Validation
  if (!name || !age) {
    return res.status(400).json({ message: "Name and age are required" });
  }

  students.push({ id, name, age });

  res.status(201).json({
    message: "Student added successfully",
    students
  });
});

// ✅ PUT (update student)
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const { name, age } = req.body;

  let student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  if (name) student.name = name;
  if (age) student.age = age;

  res.json({
    message: "Student updated",
    student
  });
});

// ✅ DELETE student
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id);

  const exists = students.some(s => s.id === id);

  if (!exists) {
    return res.status(404).json({ message: "Student not found" });
  }

  students = students.filter(s => s.id !== id);

  res.json({
    message: "Student deleted",
    students
  });
});

// Server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});