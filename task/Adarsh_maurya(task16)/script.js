const students = [
  { name: 'Aman', marks: 92, className: '10-A', address: 'Delhi' },
  { name: 'Bhavna', marks: 88, className: '10-B', address: 'Lucknow' },
  { name: 'Chirag', marks: 95, className: '10-A', address: 'Jaipur' },
  { name: 'Divya', marks: 81, className: '10-C', address: 'Patna' },
  { name: 'Esha', marks: 90, className: '10-B', address: 'Mumbai' },
  { name: 'Farhan', marks: 76, className: '10-D', address: 'Bhopal' },
  { name: 'Gaurav', marks: 84, className: '10-A', address: 'Noida' },
  { name: 'Heena', marks: 97, className: '10-C', address: 'Ahmedabad' }
];

const studentList = document.getElementById('studentList');
const searchInput = document.getElementById('searchInput');

function renderStudents(studentData) {
  studentList.innerHTML = '';

  if (studentData.length === 0) {
    studentList.innerHTML = '<p class="no-result">No student found with that name.</p>';
    return;
  }

  studentData.forEach((student) => {
    const card = document.createElement('div');
    card.className = 'student-card';
    card.innerHTML = `
      <h2>${student.name}</h2>
      <p><span>Marks:</span> ${student.marks}</p>
      <p><span>Class:</span> ${student.className}</p>
      <p><span>Address:</span> ${student.address}</p>
    `;
    studentList.appendChild(card);
  });
}

searchInput.addEventListener('input', (event) => {
  const searchText = event.target.value.trim().toLowerCase();

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchText)
  );

  renderStudents(filteredStudents);
});

renderStudents(students);
