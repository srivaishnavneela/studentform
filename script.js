const form = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

function displayStudents() {
    studentList.innerHTML = "";

    students.forEach((student, index) => {
        const row = document.createElement("tr");

        [
            student.name,
            student.roll,
            student.email,
            student.course
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            students.splice(index, 1);
            saveStudents();
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);
        studentList.appendChild(row);
    });
}

function saveStudents() {
    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
    displayStudents();
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        email: document.getElementById("email").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        gender: document.getElementById("gender").value,
        dob: document.getElementById("dob").value,
        course: document.getElementById("course").value,
        address: document.getElementById("address").value.trim()
    };

    if (students.some(s => s.roll === student.roll)) {
        alert("Roll Number already exists!");
        return;
    }

    if (!/^\d{10}$/.test(student.phone)) {
        alert("Enter a valid 10-digit phone number!");
        return;
    }

    students.push(student);

    saveStudents();

    form.reset();

    alert("Student registered successfully!");
});

displayStudents();