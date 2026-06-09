import React, { useState } from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: 'Aarav Kumar', age: 20, course: 'Computer Science' },
    { id: 2, name: 'Priya Singh', age: 19, course: 'Information Technology' },
    { id: 3, name: 'Rohan Patel', age: 21, course: 'Data Science' },
  ]);

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    course: '',
  });

  // Handle input changes in the form
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value,
    }));
  };

  // Add new student
  const handleAddStudent = (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim() || !formData.age.trim() || !formData.course.trim()) {
      alert('Please fill all fields');
      return;
    }

    // Check valid age
    if (isNaN(formData.age) || parseInt(formData.age) <= 0) {
      alert('Please enter a valid age');
      return;
    }

    // Create new student object
    const newStudent = {
      id: Date.now(),
      name: formData.name,
      age: parseInt(formData.age),
      course: formData.course,
    };

    // Update students array
    setStudents([...students, newStudent]);

    // Reset form
    setFormData({
      name: '',
      age: '',
      course: '',
    });
  };

  // Delete student by ID
  const handleDeleteStudent = (id) => {
    const updatedStudents = students.filter(student => student.id !== id);
    setStudents(updatedStudents);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Student Management System</h1>
        <p>Manage student records efficiently</p>
      </header>

      <main className="app-main">
        <StudentForm
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleAddStudent}
        />

        <StudentList
          students={students}
          onDelete={handleDeleteStudent}
        />
      </main>

      <footer className="app-footer">
        <p>&copy; 2024 Student Management App | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
