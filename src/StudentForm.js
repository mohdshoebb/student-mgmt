import React from 'react';

function StudentForm({ formData, onInputChange, onSubmit }) {
  return (
    <div className="form-container">
      <h2>Add New Student</h2>
      <form onSubmit={onSubmit} className="student-form">
        <div className="form-group">
          <label htmlFor="name">Student Name:</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={onInputChange}
            placeholder="Enter student's full name"
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label htmlFor="age">Age:</label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData.age}
            onChange={onInputChange}
            placeholder="Enter age"
            className="form-input"
            min="1"
            max="100"
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Course:</label>
          <input
            type="text"
            id="course"
            name="course"
            value={formData.course}
            onChange={onInputChange}
            placeholder="Enter course name"
            className="form-input"
          />
        </div>

        <button type="submit" className="submit-btn">
          Add Student
        </button>
      </form>
    </div>
  );
}

export default StudentForm;
