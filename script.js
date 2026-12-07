
// ==========================================
// STUDENTINFO - STUDENT MANAGEMENT SYSTEM
// ==========================================

// ---------- LOCAL STORAGE ----------

function loadData(key, defaultValue) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : defaultValue;
    } catch (error) {
        return defaultValue;
    }
}

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
    localStorage.setItem("academicRecords", JSON.stringify(academicRecords));
    localStorage.setItem("attendanceRecords", JSON.stringify(attendanceRecords));
    localStorage.setItem("fees", JSON.stringify(fees));
    localStorage.setItem("documents", JSON.stringify(documents));
}

function createSampleStudents() {
    return [
        {
            id: "S-2026-001",
            studentName: "Arjun Kumar",
            dob: "2004-05-15",
            gender: "Male",
            nationality: "Indian",
            bloodGroup: "B+",
            contact: "9876543210",
            studentEmail: "arjun@example.com",
            permanentAddress: "12 Main Road",
            currentAddress: "12 Main Road",
            city: "Chennai",
            state: "Tamil Nadu",
            pincode: "600001",
            country: "India",
            department: "Computer Science",
            year: "3rd Year",
            enrollmentDate: "2024-06-01",
            academicStatus: "Active",
            cgpa: "8.7",
            fatherName: "Raj Kumar",
            motherName: "Priya Kumar",
            guardianContact: "9876543215",
            guardianEmail: "raj@example.com",
            guardianRelation: "Father"
        },
        {
            id: "S-2026-002",
            studentName: "Priya Sharma",
            dob: "2005-08-20",
            gender: "Female",
            nationality: "Indian",
            bloodGroup: "O+",
            contact: "9876543211",
            studentEmail: "priya@example.com",
            permanentAddress: "25 Lake Road",
            currentAddress: "25 Lake Road",
            city: "Coimbatore",
            state: "Tamil Nadu",
            pincode: "641001",
            country: "India",
            department: "Information Technology",
            year: "2nd Year",
            enrollmentDate: "2025-06-01",
            academicStatus: "Active",
            cgpa: "9.1",
            fatherName: "Suresh Sharma",
            motherName: "Meena Sharma",
            guardianContact: "9876543216",
            guardianEmail: "suresh@example.com",
            guardianRelation: "Father"
        },
        {
            id: "S-2026-003",
            studentName: "Rahul Verma",
            dob: "2003-01-10",
            gender: "Male",
            nationality: "Indian",
            bloodGroup: "A+",
            contact: "9876543212",
            studentEmail: "rahul@example.com",
            permanentAddress: "8 Gandhi Street",
            currentAddress: "8 Gandhi Street",
            city: "Madurai",
            state: "Tamil Nadu",
            pincode: "625001",
            country: "India",
            department: "Electronics",
            year: "4th Year",
            enrollmentDate: "2023-06-01",
            academicStatus: "Active",
            cgpa: "8.4",
            fatherName: "Mohan Verma",
            motherName: "Lakshmi Verma",
            guardianContact: "9876543217",
            guardianEmail: "mohan@example.com",
            guardianRelation: "Father"
        }
    ];
}

let students = loadData("students", null);

if (!students) {
    students = createSampleStudents();
}

let academicRecords = loadData("academicRecords", []);
let attendanceRecords = loadData("attendanceRecords", []);
let fees = loadData("fees", null);
let documents = loadData("documents", []);

if (!fees) {
    fees = [
        {
            id: 1,
            studentId: "S-2026-001",
            type: "Tuition Fee",
            amount: 25000,
            dueDate: "2026-12-15",
            status: "Pending"
        },
        {
            id: 2,
            studentId: "S-2026-002",
            type: "Tuition Fee",
            amount: 20000,
            dueDate: "2026-11-15",
            status: "Paid"
        }
    ];
}

let editingStudentId = null;
let enrollmentChart = null;
let departmentChart = null;

saveData();


// ---------- HELPER FUNCTIONS ----------

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, function (character) {
        return {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        }[character];
    });
}

function formatDate(date) {
    if (!date) return "-";

    return new Date(date + "T00:00:00").toLocaleDateString("en-IN");
}

function getStudentName(studentId) {
    const student = students.find(s => s.id === studentId);
    return student ? student.studentName : "Unknown Student";
}

function showToast(message) {
    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);
}

function getNextStudentId() {
    const numbers = students.map(student => {
        const match = student.id.match(/(\d+)$/);
        return match ? Number(match[1]) : 0;
    });

    const nextNumber = Math.max(0, ...numbers) + 1;

    return "S-2026-" + String(nextNumber).padStart(3, "0");
}

function resetRegistrationForm() {
    const form = document.getElementById("studentForm");

    if (form) form.reset();

    editingStudentId = null;

    const idField = document.getElementById("studentId");
    if (idField) idField.value = getNextStudentId();

    document.querySelectorAll(".form-step").forEach(step => {
        step.classList.remove("active");
    });

    document.getElementById("step1")?.classList.add("active");

    document.querySelectorAll(".step").forEach(step => {
        step.classList.remove("active");
    });

    document.querySelector(".step")?.classList.add("active");

    const submitButton = document.querySelector(
        '#studentForm button[type="submit"]'
    );

    if (submitButton) submitButton.textContent = "Register Student";
}


// ---------- LOGIN AND LOGOUT ----------

function showApplication() {
    document.getElementById("loginPage").style.display = "none";
    document.getElementById("appContainer").style.display = "flex";

    updateAll();
    showPage("dashboard");
}

document.getElementById("loginForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;

    if (email === "admin@studentinfo.com" && password === "admin123") {
        localStorage.setItem("studentInfoLoggedIn", "true");
        showApplication();
        showToast("Login successful!");
    } else {
        showToast("Invalid email or password!");
    }
});

document.getElementById("logoutBtn")?.addEventListener("click", function () {
    localStorage.removeItem("studentInfoLoggedIn");

    document.getElementById("appContainer").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";

    showToast("Logged out successfully");
});


// ---------- PAGE NAVIGATION ----------

const pageTitles = {
    dashboard: "Dashboard",
    students: "Student Management",
    register: "Student Registration",
    profile: "Student Profile",
    academics: "Academic Records",
    attendance: "Attendance Management",
    fees: "Fee Management",
    documents: "Student Documents",
    reports: "Reports"
};

function showPage(page) {
    document.querySelectorAll(".page-section").forEach(section => {
        section.classList.remove("active");
    });

    const selectedPage = document.getElementById(page);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("active");

        if (link.dataset.page === page) {
            link.classList.add("active");
        }
    });

    document.getElementById("pageTitle").textContent =
        pageTitles[page] || "StudentInfo";

    document.getElementById("sidebar")?.classList.remove("open");

    if (page === "register" && !editingStudentId) {
        resetRegistrationForm();
    }

    if (page === "students") renderStudents();
    if (page === "profile") renderProfile();
    if (page === "academics") renderAcademicRecords();
    if (page === "attendance") renderAttendance();
    if (page === "fees") renderFees();
    if (page === "documents") renderDocuments();
    if (page === "reports") updateReports();
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", function () {
        showPage(this.dataset.page);
    });
});

document.getElementById("menuBtn")?.addEventListener("click", function () {
    document.getElementById("sidebar")?.classList.toggle("open");
});


// ---------- MULTI-STEP REGISTRATION ----------

function nextStep(stepNumber) {
    const currentStep = document.querySelector(".form-step.active");

    if (!currentStep) return;

    const inputs = currentStep.querySelectorAll(
        "input[required], select[required], textarea[required]"
    );

    for (const input of inputs) {
        if (!input.checkValidity()) {
            input.reportValidity();
            return;
        }
    }

    document.querySelectorAll(".form-step").forEach(step => {
        step.classList.remove("active");
    });

    document.getElementById("step" + stepNumber)?.classList.add("active");

    document.querySelectorAll(".step").forEach((step, index) => {
        step.classList.toggle("active", index < stepNumber);
    });
}

function previousStep(stepNumber) {
    document.querySelectorAll(".form-step").forEach(step => {
        step.classList.remove("active");
    });

    document.getElementById("step" + stepNumber)?.classList.add("active");

    document.querySelectorAll(".step").forEach((step, index) => {
        step.classList.toggle("active", index < stepNumber);
    });
}

window.nextStep = nextStep;
window.previousStep = previousStep;


// ---------- STUDENT REGISTRATION ----------

document.getElementById("studentForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const student = {
        id: editingStudentId || getNextStudentId(),
        studentName: document.getElementById("studentName").value.trim(),
        dob: document.getElementById("dob").value,
        gender: document.getElementById("gender").value,
        nationality: document.getElementById("nationality").value,
        bloodGroup: document.getElementById("bloodGroup").value,
        contact: document.getElementById("contact").value,
        studentEmail: document.getElementById("studentEmail").value.trim(),

        permanentAddress: document.getElementById("permanentAddress").value,
        currentAddress: document.getElementById("currentAddress").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,
        pincode: document.getElementById("pincode").value,
        country: document.getElementById("country").value,

        department: document.getElementById("department").value,
        year: document.getElementById("year").value,
        enrollmentDate: document.getElementById("enrollmentDate").value,
        academicStatus: document.getElementById("academicStatus").value,
        cgpa: document.getElementById("cgpa").value,

        fatherName: document.getElementById("fatherName").value,
        motherName: document.getElementById("motherName").value,
        guardianContact: document.getElementById("guardianContact").value,
        guardianEmail: document.getElementById("guardianEmail").value,
        guardianRelation: document.getElementById("guardianRelation").value
    };

    if (editingStudentId) {
        const index = students.findIndex(s => s.id === editingStudentId);

        if (index !== -1) {
            students[index] = student;
        }

        showToast("Student details updated!");
    } else {
        students.push(student);
        showToast("Student registered successfully!");
    }

    saveData();
    resetRegistrationForm();
    updateAll();
    showPage("students");
});


// ---------- STUDENT LIST ----------

function renderStudents() {
    const table = document.getElementById("studentsTable");

    if (!table) return;

    const search = document.getElementById("studentSearch")?.value.toLowerCase() || "";
    const department = document.getElementById("departmentFilter")?.value || "";
    const year = document.getElementById("yearFilter")?.value || "";
    const status = document.getElementById("statusFilter")?.value || "";

    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.studentName.toLowerCase().includes(search) ||
            student.id.toLowerCase().includes(search) ||
            student.studentEmail.toLowerCase().includes(search);

        const matchesDepartment =
            !department || student.department === department;

        const matchesYear =
            !year || student.year === year;

        const matchesStatus =
            !status || student.academicStatus === status;

        return matchesSearch && matchesDepartment &&
            matchesYear && matchesStatus;
    });

    if (filteredStudents.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="6">No students found.</td>
            </tr>
        `;
        return;
    }

    table.innerHTML = filteredStudents.map(student => `
        <tr>
            <td>${escapeHTML(student.id)}</td>
            <td>${escapeHTML(student.studentName)}</td>
            <td>${escapeHTML(student.department)}</td>
            <td>${escapeHTML(student.year)}</td>
            <td>${escapeHTML(student.academicStatus)}</td>
            <td>
                <button class="btn btn-sm" onclick="viewStudent('${escapeHTML(student.id)}')">
                    View
                </button>
                <button class="btn btn-sm" onclick="editStudent('${escapeHTML(student.id)}')">
                    Edit
                </button>
                <button class="btn btn-sm" onclick="generateIDCard('${escapeHTML(student.id)}')">
                    ID Card
                </button>
                <button class="btn btn-danger btn-sm" onclick="deleteStudent('${escapeHTML(student.id)}')">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

["studentSearch", "departmentFilter", "yearFilter", "statusFilter"].forEach(id => {
    document.getElementById(id)?.addEventListener("input", renderStudents);
    document.getElementById(id)?.addEventListener("change", renderStudents);
});


// ---------- VIEW STUDENT PROFILE ----------

let selectedStudentId = null;

function viewStudent(id) {
    selectedStudentId = id;
    showPage("profile");
    renderProfile();
}

function renderProfile() {
    const container = document.getElementById("studentProfileContent");

    if (!container) return;

    const student = students.find(s => s.id === selectedStudentId);

    if (!student) {
        container.innerHTML = "<p>Select a student from the student list.</p>";
        return;
    }

    container.innerHTML = `
        <div class="profile-card">
            <h2>${escapeHTML(student.studentName)}</h2>
            <p><strong>Student ID:</strong> ${escapeHTML(student.id)}</p>
            <p><strong>Email:</strong> ${escapeHTML(student.studentEmail)}</p>
            <p><strong>Contact:</strong> ${escapeHTML(student.contact)}</p>

            <h3>Personal Information</h3>
            <p><strong>Date of Birth:</strong> ${formatDate(student.dob)}</p>
            <p><strong>Gender:</strong> ${escapeHTML(student.gender)}</p>
            <p><strong>Nationality:</strong> ${escapeHTML(student.nationality)}</p>
            <p><strong>Blood Group:</strong> ${escapeHTML(student.bloodGroup)}</p>

            <h3>Address Information</h3>
            <p><strong>Permanent Address:</strong> ${escapeHTML(student.permanentAddress)}</p>
            <p><strong>Current Address:</strong> ${escapeHTML(student.currentAddress)}</p>
            <p><strong>City:</strong> ${escapeHTML(student.city)}</p>
            <p><strong>State:</strong> ${escapeHTML(student.state)}</p>
            <p><strong>Pincode:</strong> ${escapeHTML(student.pincode)}</p>
            <p><strong>Country:</strong> ${escapeHTML(student.country)}</p>

            <h3>Academic Information</h3>
            <p><strong>Department:</strong> ${escapeHTML(student.department)}</p>
            <p><strong>Year:</strong> ${escapeHTML(student.year)}</p>
            <p><strong>Enrollment Date:</strong> ${formatDate(student.enrollmentDate)}</p>
            <p><strong>Status:</strong> ${escapeHTML(student.academicStatus)}</p>
            <p><strong>CGPA:</strong> ${escapeHTML(student.cgpa)}</p>

            <h3>Guardian Information</h3>
            <p><strong>Father's Name:</strong> ${escapeHTML(student.fatherName)}</p>
            <p><strong>Mother's Name:</strong> ${escapeHTML(student.motherName)}</p>
            <p><strong>Guardian Contact:</strong> ${escapeHTML(student.guardianContact)}</p>
            <p><strong>Guardian Email:</strong> ${escapeHTML(student.guardianEmail)}</p>
            <p><strong>Relation:</strong> ${escapeHTML(student.guardianRelation)}</p>

            <button class="btn" onclick="editStudent('${escapeHTML(student.id)}')">
                Edit Student
            </button>

            <button class="btn" onclick="generateIDCard('${escapeHTML(student.id)}')">
                Generate ID Card
            </button>
        </div>
    `;
}


// ---------- EDIT STUDENT ----------

function editStudent(id) {
    const student = students.find(s => s.id === id);

    if (!student) return;

    editingStudentId = id;

    showPage("register");

    Object.keys(student).forEach(key => {
        const field = document.getElementById(key);

        if (field) {
            field.value = student[key] ?? "";
        }
    });

    document.querySelectorAll(".form-step").forEach(step => {
        step.classList.remove("active");
    });

    document.getElementById("step1")?.classList.add("active");

    document.querySelectorAll(".step").forEach((step, index) => {
        step.classList.toggle("active", index === 0);
    });

    const submitButton = document.querySelector(
        '#studentForm button[type="submit"]'
    );

    if (submitButton) submitButton.textContent = "Update Student";
}


// ---------- DELETE STUDENT ----------

function deleteStudent(id) {
    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    students = students.filter(student => student.id !== id);
    academicRecords = academicRecords.filter(record => record.studentId !== id);
    attendanceRecords = attendanceRecords.filter(record => record.studentId !== id);
    fees = fees.filter(fee => fee.studentId !== id);
    documents = documents.filter(doc => doc.studentId !== id);

    if (selectedStudentId === id) {
        selectedStudentId = null;
    }

    saveData();
    updateAll();

    showToast("Student deleted successfully!");
}


// ---------- STUDENT ID CARD ----------

function generateIDCard(id) {
    const student = students.find(s => s.id === id);

    if (!student) return;

    const content = document.getElementById("idCardContent");

    content.innerHTML = `
        <div class="id-card">
            <h2>STUDENT ID CARD</h2>
            <h3>STUDENTINFO</h3>
            <hr>
            <h2>${escapeHTML(student.studentName)}</h2>
            <p><strong>ID:</strong> ${escapeHTML(student.id)}</p>
            <p><strong>Department:</strong> ${escapeHTML(student.department)}</p>
            <p><strong>Year:</strong> ${escapeHTML(student.year)}</p>
            <p><strong>Contact:</strong> ${escapeHTML(student.contact)}</p>
            <p><strong>Email:</strong> ${escapeHTML(student.studentEmail)}</p>
            <hr>
            <p>Authorized Student Identity Card</p>
        </div>
    `;

    document.getElementById("idCardModal").style.display = "flex";
}

function closeModal(id) {
    document.getElementById(id).style.display = "none";
}

window.viewStudent = viewStudent;
window.editStudent = editStudent;
window.deleteStudent = deleteStudent;
window.generateIDCard = generateIDCard;
window.closeModal = closeModal;


// ---------- DROPDOWN POPULATION ----------

function populateStudentDropdowns() {
    const dropdownIds = [
        "academicStudent",
        "attendanceStudent",
        "feeStudent",
        "documentStudent"
    ];

    dropdownIds.forEach(id => {
        const dropdown = document.getElementById(id);

        if (!dropdown) return;

        const previousValue = dropdown.value;

        dropdown.innerHTML = `
            <option value="">Select Student</option>
            ${students.map(student => `
                <option value="${escapeHTML(student.id)}">
                    ${escapeHTML(student.studentName)} (${escapeHTML(student.id)})
                </option>
            `).join("")}
        `;

        if (students.some(student => student.id === previousValue)) {
            dropdown.value = previousValue;
        }
    });
}


// ---------- ACADEMIC RECORDS ----------

document.getElementById("academicForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
        id: Date.now(),
        studentId: document.getElementById("academicStudent").value,
        subject: document.getElementById("subject").value,
        semester: document.getElementById("semester").value,
        grade: document.getElementById("grade").value,
        credits: document.getElementById("credits").value
    };

    if (!record.studentId) {
        showToast("Please select a student");
        return;
    }

    academicRecords.push(record);

    saveData();
    this.reset();
    renderAcademicRecords();

    showToast("Academic record added!");
});

function renderAcademicRecords() {
    const table = document.getElementById("academicTable");

    if (!table) return;

    if (academicRecords.length === 0) {
        table.innerHTML = "<tr><td colspan='6'>No academic records found.</td></tr>";
        return;
    }

    table.innerHTML = academicRecords.map(record => `
        <tr>
            <td>${escapeHTML(getStudentName(record.studentId))}</td>
            <td>${escapeHTML(record.subject)}</td>
            <td>${escapeHTML(record.semester)}</td>
            <td>${escapeHTML(record.grade)}</td>
            <td>${escapeHTML(record.credits)}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteAcademic(${record.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

function deleteAcademic(id) {
    academicRecords = academicRecords.filter(record => record.id !== id);

    saveData();
    renderAcademicRecords();

    showToast("Academic record deleted");
}

window.deleteAcademic = deleteAcademic;


// ---------- ATTENDANCE ----------

document.getElementById("attendanceForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const record = {
        id: Date.now(),
        studentId: document.getElementById("attendanceStudent").value,
        date: document.getElementById("attendanceDate").value,
        status: document.getElementById("attendanceStatus").value,
        course: document.getElementById("attendanceCourse").value
    };

    if (!record.studentId) {
        showToast("Please select a student");
        return;
    }

    attendanceRecords.push(record);

    saveData();
    this.reset();
    renderAttendance();

    showToast("Attendance recorded!");
});

function renderAttendance() {
    const table = document.getElementById("attendanceTable");

    if (!table) return;

    if (attendanceRecords.length === 0) {
        table.innerHTML = "<tr><td colspan='5'>No attendance records found.</td></tr>";
        return;
    }

    table.innerHTML = attendanceRecords.map(record => `
        <tr>
            <td>${escapeHTML(getStudentName(record.studentId))}</td>
            <td>${formatDate(record.date)}</td>
            <td>${escapeHTML(record.course)}</td>
            <td>${escapeHTML(record.status)}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteAttendance(${record.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

function deleteAttendance(id) {
    attendanceRecords = attendanceRecords.filter(record => record.id !== id);

    saveData();
    renderAttendance();

    showToast("Attendance record deleted");
}

window.deleteAttendance = deleteAttendance;


// ---------- FEE MANAGEMENT ----------

document.getElementById("feeForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const fee = {
        id: Date.now(),
        studentId: document.getElementById("feeStudent").value,
        type: document.getElementById("feeType").value,
        amount: Number(document.getElementById("feeAmount").value),
        dueDate: document.getElementById("feeDueDate").value,
        status: "Pending"
    };

    if (!fee.studentId) {
        showToast("Please select a student");
        return;
    }

    fees.push(fee);

    saveData();
    this.reset();
    renderFees();
    updateDashboard();

    showToast("Fee record added!");
});


function renderFees() {
    const table = document.getElementById("feeTable");

    if (!table) return;

    if (fees.length === 0) {
        table.innerHTML = `
            <tr>
                <td colspan="7">No fee records found.</td>
            </tr>
        `;
        return;
    }

    table.innerHTML = fees.map(fee => `
        <tr>
            <td>${escapeHTML(fee.studentId)}</td>

            <td>${escapeHTML(getStudentName(fee.studentId))}</td>

            <td>${escapeHTML(fee.type)}</td>

            <td>₹${Number(fee.amount).toLocaleString("en-IN")}</td>

            <td>${formatDate(fee.dueDate)}</td>

            <td>${escapeHTML(fee.status)}</td>

            <td>
                ${fee.status === "Pending" ? `
                    <button class="btn btn-sm"
                        onclick="markFeePaid(${fee.id})">
                        Mark Paid
                    </button>
                ` : `
                    <span>Completed</span>
                `}

                <button class="btn btn-danger btn-sm"
                    onclick="deleteFee(${fee.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

function markFeePaid(id) {
    const fee = fees.find(f => f.id === id);

    if (fee) {
        fee.status = "Paid";
        fee.paidDate = new Date().toISOString().split("T")[0];
    }

    saveData();
    renderFees();
    updateDashboard();

    showToast("Fee marked as paid!");
}

function deleteFee(id) {
    fees = fees.filter(fee => fee.id !== id);

    saveData();
    renderFees();
    updateDashboard();

    showToast("Fee record deleted");
}

window.markFeePaid = markFeePaid;
window.deleteFee = deleteFee;


// ---------- DOCUMENT MANAGEMENT ----------

document.getElementById("documentForm")?.addEventListener("submit", function (event) {
    event.preventDefault();

    const studentId = document.getElementById("documentStudent").value;
    const documentName = document.getElementById("documentName").value;
    const fileInput = document.getElementById("documentFile");

    if (!studentId || !fileInput.files.length) {
        showToast("Select a student and a file");
        return;
    }

    const file = fileInput.files[0];

    if (file.size > 1024 * 1024) {
        showToast("Please upload a file smaller than 1 MB");
        return;
    }

    const reader = new FileReader();

    reader.onload = function () {
        const documentRecord = {
            id: Date.now(),
            studentId: studentId,
            name: documentName,
            fileName: file.name,
            fileType: file.type,
            data: reader.result,
            uploadDate: new Date().toISOString().split("T")[0]
        };

        documents.push(documentRecord);

        try {
            saveData();
            renderDocuments();
            document.getElementById("documentForm").reset();
            showToast("Document uploaded successfully!");
        } catch (error) {
            documents.pop();
            showToast("Storage is full. Try a smaller file.");
        }
    };

    reader.readAsDataURL(file);
});

function renderDocuments() {
    const table = document.getElementById("documentTable");

    if (!table) return;

    if (documents.length === 0) {
        table.innerHTML = "<tr><td colspan='5'>No documents uploaded.</td></tr>";
        return;
    }

    table.innerHTML = documents.map(doc => `
        <tr>
            <td>${escapeHTML(getStudentName(doc.studentId))}</td>
            <td>${escapeHTML(doc.name)}</td>
            <td>${escapeHTML(doc.fileName)}</td>
            <td>${formatDate(doc.uploadDate)}</td>
            <td>
                <a href="${doc.data}" download="${escapeHTML(doc.fileName)}">
                    Download
                </a>
                <button class="btn btn-danger btn-sm" onclick="deleteDocument(${doc.id})">
                    Delete
                </button>
            </td>
        </tr>
    `).join("");
}

function deleteDocument(id) {
    documents = documents.filter(doc => doc.id !== id);

    saveData();
    renderDocuments();

    showToast("Document deleted");
}

window.deleteDocument = deleteDocument;


// ---------- DASHBOARD ----------

function updateDashboard() {
    const total = students.length;

    const active = students.filter(
        student => student.academicStatus === "Active"
    ).length;

    const departments = new Set(
        students.map(student => student.department)
    ).size;

    const pending = fees
        .filter(fee => fee.status === "Pending")
        .reduce((sum, fee) => sum + Number(fee.amount), 0);

    document.getElementById("totalStudents").textContent = total;
    document.getElementById("activeStudents").textContent = active;
    document.getElementById("totalDepartments").textContent = departments;

    document.getElementById("pendingFees").textContent =
        "₹" + pending.toLocaleString("en-IN");

    const recentTable = document.getElementById("recentStudentsTable");

    if (recentTable) {
        const recent = [...students].slice(-5).reverse();

        recentTable.innerHTML = recent.length
            ? recent.map(student => `
                <tr>
                    <td>${escapeHTML(student.id)}</td>
                    <td>${escapeHTML(student.studentName)}</td>
                    <td>${escapeHTML(student.department)}</td>
                    <td>${escapeHTML(student.academicStatus)}</td>
                </tr>
            `).join("")
            : "<tr><td colspan='4'>No students available.</td></tr>";
    }

    renderCharts();
}

function renderCharts() {
    if (typeof Chart === "undefined") return;

    const enrollmentCanvas = document.getElementById("enrollmentChart");
    const departmentCanvas = document.getElementById("departmentChart");

    if (!enrollmentCanvas || !departmentCanvas) return;

    if (enrollmentChart) enrollmentChart.destroy();
    if (departmentChart) departmentChart.destroy();

    const enrollmentCounts = {};

    students.forEach(student => {
        const year = student.enrollmentDate
            ? student.enrollmentDate.substring(0, 4)
            : "Unknown";

        enrollmentCounts[year] = (enrollmentCounts[year] || 0) + 1;
    });

    enrollmentChart = new Chart(enrollmentCanvas, {
        type: "bar",
        data: {
            labels: Object.keys(enrollmentCounts),
            datasets: [{
                label: "Students Enrolled",
                data: Object.values(enrollmentCounts),
                backgroundColor: "#059669"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });

    const departmentCounts = {};

    students.forEach(student => {
        departmentCounts[student.department] =
            (departmentCounts[student.department] || 0) + 1;
    });

    departmentChart = new Chart(departmentCanvas, {
        type: "doughnut",
        data: {
            labels: Object.keys(departmentCounts),
            datasets: [{
                data: Object.values(departmentCounts),
                backgroundColor: [
                    "#059669",
                    "#34D399",
                    "#A7F3D0",
                    "#047857",
                    "#6EE7B7"
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false
        }
    });
}


// ---------- REPORTS ----------

function updateReports() {
    const total = students.length;

    const active = students.filter(
        student => student.academicStatus === "Active"
    ).length;

    const graduated = students.filter(
        student => student.academicStatus === "Graduated"
    ).length;

    document.getElementById("reportTotal").textContent = total;
    document.getElementById("reportActive").textContent = active;
    document.getElementById("reportGraduated").textContent = graduated;

    const table = document.getElementById("reportTable");

    if (!table) return;

    table.innerHTML = students.map(student => `
        <tr>
            <td>${escapeHTML(student.id)}</td>
            <td>${escapeHTML(student.studentName)}</td>
            <td>${escapeHTML(student.department)}</td>
            <td>${escapeHTML(student.year)}</td>
            <td>${escapeHTML(student.academicStatus)}</td>
            <td>${escapeHTML(student.cgpa)}</td>
        </tr>
    `).join("");
}


// ---------- EXPORT CSV ----------

function exportCSV() {
    if (students.length === 0) {
        showToast("No student data to export");
        return;
    }

    const headers = [
        "Student ID",
        "Name",
        "Email",
        "Contact",
        "Department",
        "Year",
        "Status",
        "CGPA"
    ];

    const rows = students.map(student => [
        student.id,
        student.studentName,
        student.studentEmail,
        student.contact,
        student.department,
        student.year,
        student.academicStatus,
        student.cgpa
    ]);

    function csvCell(value) {
        return '"' + String(value ?? "").replace(/"/g, '""') + '"';
    }

    const csvContent = [
        headers.map(csvCell).join(","),
        ...rows.map(row => row.map(csvCell).join(","))
    ].join("\n");

    downloadFile(
        "\uFEFF" + csvContent,
        "student-report.csv",
        "text/csv;charset=utf-8;"
    );

    showToast("CSV report downloaded!");
}


// ---------- EXPORT JSON ----------

function exportJSON() {
    const backup = {
        students,
        academicRecords,
        attendanceRecords,
        fees,
        documents
    };

    downloadFile(
        JSON.stringify(backup, null, 4),
        "studentinfo-backup.json",
        "application/json"
    );

    showToast("JSON backup downloaded!");
}

function downloadFile(content, filename, type) {
    const blob = new Blob([content], { type: type });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
}

window.exportCSV = exportCSV;
window.exportJSON = exportJSON;


// ---------- DARK MODE ----------

const darkModeBtn = document.getElementById("darkModeBtn");

if (localStorage.getItem("studentInfoDarkMode") === "true") {
    document.body.classList.add("dark-mode");
}

darkModeBtn?.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "studentInfoDarkMode",
        document.body.classList.contains("dark-mode")
    );
});


// ---------- UPDATE ALL MODULES ----------

function updateAll() {
    saveData();
    populateStudentDropdowns();
    updateDashboard();
    renderStudents();
    renderAcademicRecords();
    renderAttendance();
    renderFees();
    renderDocuments();
    updateReports();
}


// ---------- APPLICATION START ----------

document.addEventListener("DOMContentLoaded", function () {
    const loggedIn = localStorage.getItem("studentInfoLoggedIn") === "true";

    document.getElementById("loginPage").style.display =
        loggedIn ? "none" : "flex";

    document.getElementById("appContainer").style.display =
        loggedIn ? "flex" : "none";

    const studentIdField = document.getElementById("studentId");

    if (studentIdField) {
        studentIdField.value = getNextStudentId();
    }

    updateAll();

    if (loggedIn) {
        showPage("dashboard");
    }
});
