import React from 'react';

function StudentList({ students, onDelete }) {
  return (
    <div className="list-container">
      <h2>Student Records ({students.length})</h2>
      
      {students.length === 0 ? (
        <div className="empty-state">
          <p>No students added yet. Add your first student to get started!</p>
        </div>
      ) : (
        <table className="student-table">
          <thead>
            <tr>
              <th>S.No</th>
              <th>Student Name</th>
              <th>Age</th>
              <th>Course</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student, index) => (
              <tr key={student.id} className="student-row">
                <td>{index + 1}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.course}</td>
                <td>
                  <button
                    onClick={() => {
                      if (window.confirm(`Delete ${student.name}?`)) {
                        onDelete(student.id);
                      }
                    }}
                    className="delete-btn"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default StudentList;
