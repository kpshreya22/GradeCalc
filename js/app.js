
/*
  GradeCalc - Main Application
  Connects HTML, curriculum, calculations and planner.
*/

import { getCurricula, saveGrades, loadGrades,
    setSimulateServerError } from "./api.js";

import { getSubjects } from "./data.js";

import {
    calculateSGPA,
    calculateCGPA,
    getArrears,
    createSemesterSummary
} from "./grades.js";

import {
    calculateRequiredSGPA,
    convertToPercentage,
    updateReattempt
} from "./planner.js";

import { formatNumber } from "./utils.js";

// Application state
let curricula = [];
let selectedCurriculum = null;
let selectedSemester = 1;

let grades = {};
let reattempts = {};

// Student session identifier
const studentId = "gradeCalcStudent";

// Get HTML elements
const departmentSelect =
    document.getElementById("department");

const regulationSelect =
    document.getElementById("regulation");

const subjectTable =
    document.getElementById("subject-table-body");

const curriculumStatus =
    document.getElementById("curriculum-status");

const sgpaResult =
    document.getElementById("sgpa-result");

const overallCGPA =
    document.getElementById("overall-cgpa");

const totalCreditsEarned =
    document.getElementById("total-credits-earned");

const semesterSummaryBody =
    document.getElementById("semester-summary-body");

const arrearTableBody =
    document.getElementById("arrear-table-body");

const arrearStatus =
    document.getElementById("arrear-status");

const clearedArrearList =
    document.getElementById("cleared-arrear-list");

const clearedArrearStatus =
    document.getElementById("cleared-arrear-status");

const targetInput =
    document.getElementById("target-cgpa");

const targetResult =
    document.getElementById("target-result");

const remainingCredits =
    document.getElementById("remaining-credits");

const remainingSemesters =
    document.getElementById("remaining-semesters");

const percentageCGPA =
    document.getElementById("percentage-cgpa");

const percentageMultiplier =
    document.getElementById("percentage-multiplier");

const percentageResult =
    document.getElementById("percentage-result");


// Display a message safely
function showMessage(element, message) {
    if (element) {
        element.textContent = message;
    }
}


// Show notification
function showToast(message, type = "success") {
    let toast = document.getElementById("gradecalc-toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "gradecalc-toast";
        toast.setAttribute("role", "status");

        Object.assign(toast.style, {
            position: "fixed",
            bottom: "20px",
            right: "20px",
            padding: "14px 20px",
            borderRadius: "8px",
            zIndex: "9999",
            background: "var(--surface, white)",
            color: "var(--text, black)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
        });

        document.body.appendChild(toast);
    }

    toast.textContent = message;

    toast.style.borderLeft =
        type === "error"
            ? "5px solid red"
            : "5px solid green";

    clearTimeout(showToast.timer);

    showToast.timer = setTimeout(() => {
        toast.remove();
    }, 4000);
}


// Get all available subjects
function getAllSubjects() {
    if (!selectedCurriculum) {
        return [];
    }

    return Object.values(selectedCurriculum.semesters)
        .flatMap(semester => semester.subjects);
}


// Load curriculum from mock API
async function initializeApp() {

    showMessage(
        curriculumStatus,
        "Loading curriculum..."
    );

    try {

        curricula = await getCurricula();

        departmentSelect.innerHTML =
            '<option value="">Choose Department</option>';

        curricula.forEach(item => {

            const option = document.createElement("option");

            option.value = item.department;
            option.textContent = item.departmentName;

            departmentSelect.appendChild(option);
        });

        showMessage(
            curriculumStatus,
            "Choose your department and regulation."
        );

    } catch (error) {

        console.error("Curriculum loading error:", error);

        showMessage(
            curriculumStatus,
            "Could not load curricula. Please try again."
        );

        showToast(
            "Could not load curricula. Please try again.",
            "error"
        );

    }
}


// Load regulation options
function loadRegulations() {

    const department = departmentSelect.value;

    regulationSelect.innerHTML =
        '<option value="">Choose Regulation</option>';

    selectedCurriculum = null;

    if (!department) {
        renderSubjects();
        return;
    }

    const available = curricula.filter(item =>
        item.department === department
    );

    available.forEach(item => {

        const option = document.createElement("option");

        option.value = item.regulation;
        option.textContent = item.regulation;

        regulationSelect.appendChild(option);
    });

    renderSubjects();
}


// Select curriculum
async function selectCurriculum() {

    const department = departmentSelect.value;
    const regulation = regulationSelect.value;

    if (!department || !regulation) {
        selectedCurriculum = null;
        renderSubjects();
        return;
    }

    selectedCurriculum = curricula.find(item =>
        item.department === department &&
        item.regulation === regulation
    );

    grades = {};
    reattempts = {};

    try {

        const saved = await loadGrades(studentId);

        if (saved.department === department &&
            saved.regulation === regulation) {

            grades = saved.grades || {};
            reattempts = saved.reattempts || {};

        }

    } catch (error) {

        console.error("Grade loading error:", error);

        showToast(
            "Could not load saved grades.",
            "error"
        );

    }

    selectedSemester = 1;

    renderSubjects();
    renderSummary();
    renderArrears();
    renderPlanner();
}


// Render subject table
function renderSubjects() {

    subjectTable.innerHTML = "";

    if (!selectedCurriculum) {

        subjectTable.innerHTML =
            '<tr><td colspan="5">Please select a department and regulation.</td></tr>';

        return;
    }

    const semesterData =
        selectedCurriculum.semesters[selectedSemester];

    if (!semesterData || !semesterData.verified) {

        subjectTable.innerHTML =
            '<tr><td colspan="5">Official subject data for this semester has not been verified yet.</td></tr>';

        showMessage(
            curriculumStatus,
            "Please select a semester with verified curriculum data."
        );

        return;
    }

    const subjects = getSubjects(
        selectedCurriculum.department,
        selectedCurriculum.regulation,
        selectedSemester
    );

    showMessage(
        curriculumStatus,
        `Semester ${selectedSemester} subjects loaded successfully.`
    );

    subjects.forEach(subject => {

        const row = document.createElement("tr");

        const codeCell = document.createElement("td");
        codeCell.textContent = subject.code;

        const nameCell = document.createElement("td");
        nameCell.textContent = subject.name;

        const creditCell = document.createElement("td");
        creditCell.textContent = subject.credits;

        const gradeCell = document.createElement("td");
        const gradeSelect = document.createElement("select");

        gradeSelect.setAttribute(
            "aria-label",
            `Grade for ${subject.name}`
        );

        if (subject.credits === 0) {

            gradeSelect.innerHTML = `
                <option value="">Choose status</option>
                <option value="PASS">Pass</option>
                <option value="FAIL">Fail</option>
            `;

        } else {

            gradeSelect.innerHTML = `
                <option value="">Choose Grade</option>
                <option value="O">O</option>
                <option value="A+">A+</option>
                <option value="A">A</option>
                <option value="B+">B+</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="U">U</option>
            `;

        }

        gradeSelect.value = grades[subject.code] || "";

        gradeSelect.addEventListener("change", () => {

            grades[subject.code] = gradeSelect.value;

            const points = {
                O: 10,
                "A+": 9,
                A: 8,
                "B+": 7,
                B: 6,
                C: 5,
                U: 0
            };

            pointsCell.textContent =
                subject.credits === 0
                    ? "Excluded"
                    : gradeSelect.value
                        ? points[gradeSelect.value]
                        : "-";

            renderArrears();
            renderSummary();
            renderPlanner();

        });

        gradeCell.appendChild(gradeSelect);

        const pointsCell = document.createElement("td");

        const points = {
            O: 10,
            "A+": 9,
            A: 8,
            "B+": 7,
            B: 6,
            C: 5,
            U: 0
        };

        pointsCell.textContent =
            subject.credits === 0
                ? "Excluded"
                : grades[subject.code]
                    ? points[grades[subject.code]]
                    : "-";

        row.append(
            codeCell,
            nameCell,
            creditCell,
            gradeCell,
            pointsCell
        );

        subjectTable.appendChild(row);

    });

}


// Calculate semester SGPA
function handleSGPA() {

    if (!selectedCurriculum) {
        showToast(
            "Please choose department and regulation.",
            "error"
        );
        return;
    }

    const semesterData =
        selectedCurriculum.semesters[selectedSemester];

    if (!semesterData || !semesterData.verified) {
        showToast("Semester curriculum is not available.", "error");
        return;
    }

    const result = calculateSGPA(
        semesterData.subjects,
        grades
    );

    if (!result.complete) {

        showMessage(
            sgpaResult,
            `${result.missingSubjects} subjects missing grades.`
        );

        showToast(
            "Enter grades for all credit subjects.",
            "error"
        );

        return;
    }

    showMessage(
        sgpaResult,
        `Semester ${selectedSemester} SGPA: ${formatNumber(result.sgpa)}`
    );

    renderSummary();
    renderArrears();
    renderPlanner();

}


// Render CGPA summary
function renderSummary() {

    if (!selectedCurriculum) {
        return;
    }

    const allSubjects = getAllSubjects();

    const result = calculateCGPA(
        allSubjects,
        grades,
        reattempts
    );

    showMessage(
        overallCGPA,
        result.cgpa === null
            ? "0.00"
            : formatNumber(result.cgpa)
    );

    showMessage(
        totalCreditsEarned,
        `Total Credits Earned: ${result.earnedCredits}`
    );

    semesterSummaryBody.innerHTML = "";

    Object.values(selectedCurriculum.semesters)
        .forEach(semesterData => {

            const summary = createSemesterSummary(
                semesterData,
                grades,
                reattempts
            );

            const row = document.createElement("tr");

            const values = [
                `Semester ${summary.semester}`,
                summary.registeredCredits,
                summary.earnedCredits,
                summary.sgpa === null
                    ? "Incomplete"
                    : formatNumber(summary.sgpa),
                summary.arrears
            ];

            values.forEach(value => {

                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);

            });

            semesterSummaryBody.appendChild(row);

        });

}


// Render arrear tracker
function renderArrears() {

    if (!selectedCurriculum) {
        return;
    }

    const allSubjects = getAllSubjects();

    const arrears = getArrears(
        allSubjects,
        grades,
        reattempts
    );

    arrearTableBody.innerHTML = "";
    clearedArrearList.innerHTML = "";

    showMessage(
        arrearStatus,
        arrears.length === 0
            ? "No current arrears."
            : `You have ${arrears.length} arrear(s).`
    );

    if (arrears.length === 0) {

        arrearTableBody.innerHTML =
            '<tr><td colspan="7">No arrear subjects found.</td></tr>';

    }

    arrears.forEach(subject => {

        const row = document.createElement("tr");

        const semesterNumber = Object.values(
            selectedCurriculum.semesters
        ).find(semester =>
            semester.subjects.some(item =>
                item.code === subject.code
            )
        )?.semester;

        const values = [
            subject.code,
            subject.name,
            semesterNumber,
            subject.credits,
            "U"
        ];

        values.forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const gradeCell = document.createElement("td");

        const select = document.createElement("select");

        select.setAttribute(
            "aria-label",
            `Re-attempt grade for ${subject.name}`
        );

        select.innerHTML = `
            <option value="">Choose Grade</option>
            <option value="O">O</option>
            <option value="A+">A+</option>
            <option value="A">A</option>
            <option value="B+">B+</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="U">U</option>
        `;

        select.value = reattempts[subject.code] || "";

        select.addEventListener("change", () => {

            if (select.value) {

                reattempts = updateReattempt(
                    reattempts,
                    subject.code,
                    select.value
                );

            } else {

                delete reattempts[subject.code];

            }

            renderSummary();
            renderPlanner();

        });

        gradeCell.appendChild(select);
        row.appendChild(gradeCell);

        const actionCell = document.createElement("td");

        actionCell.textContent = "Select grade above";

        row.appendChild(actionCell);

        arrearTableBody.appendChild(row);

    });

    const clearedSubjects = allSubjects.filter(subject =>
        grades[subject.code] === "U" &&
        reattempts[subject.code] &&
        reattempts[subject.code] !== "U"
    );

    showMessage(
        clearedArrearStatus,
        `Cleared arrears: ${clearedSubjects.length}`
    );

    clearedSubjects.forEach(subject => {

        const item = document.createElement("li");

        item.textContent =
            `${subject.code} - ${subject.name} - ${reattempts[subject.code]}`;

        clearedArrearList.appendChild(item);

    });

}


// Save updated grades using mock API
async function handleSaveArrears() {

    const button =
        document.getElementById("save-arrear-grades");

    button.disabled = true;

    try {

        await saveGrades(studentId, {
            department: selectedCurriculum.department,
            regulation: selectedCurriculum.regulation,
            grades: { ...grades },
            reattempts: { ...reattempts }
        });

        showMessage(
            document.getElementById("arrear-save-status"),
            "Updated grades saved successfully."
        );

        showToast("Grades saved successfully!");

        renderSummary();
        renderArrears();

    } catch (error) {

        console.error("Saving grades error:", error);

        showMessage(
            document.getElementById("arrear-save-status"),
            "Unable to save grades. Please try again."
        );

        showToast(
            "Server unavailable. Please try again.",
            "error"
        );

    } finally {

        button.disabled = false;

    }

}


// Calculate remaining academic credits
function getRemainingAcademicCredits() {

    const subjects = getAllSubjects();

    return subjects
        .filter(subject =>
            subject.credits > 0 &&
            !grades[subject.code]
        )
        .reduce((total, subject) =>
            total + subject.credits, 0);

}


// Target planner
function renderPlanner() {

    if (!selectedCurriculum) {
        return;
    }

    const semesters = Object.values(
        selectedCurriculum.semesters
    );

    const remaining = semesters.filter(semester =>
        semester.semester > selectedSemester
    ).length;

    showMessage(
        remainingSemesters,
        `Remaining semesters in the selected curriculum: ${remaining}`
    );

    showMessage(
        remainingCredits,
        `Remaining known credits: ${getRemainingAcademicCredits()}`
    );

}


// Calculate required SGPA
function handleTargetCalculation() {

    if (!selectedCurriculum) {
        showToast("Choose your curriculum first.", "error");
        return;
    }

    const target = Number(targetInput.value);

    if (!Number.isFinite(target) ||
        target < 5 ||
        target > 10) {

        showMessage(
            targetResult,
            "Target CGPA must be between 5 and 10."
        );

        return;
    }

    const allSubjects = getAllSubjects();

    const cgpaData = calculateCGPA(
        allSubjects,
        grades,
        reattempts
    );

    const remaining = getRemainingAcademicCredits();

    if (cgpaData.earnedCredits === 0 || remaining === 0) {

        showMessage(
            targetResult,
            "Enter completed grades and verify remaining curriculum credits first."
        );

        return;
    }

    const result = calculateRequiredSGPA(
        target,
        cgpaData.earnedCredits,
        cgpaData.totalPoints,
        remaining
    );

    if (!result.valid) {

        showMessage(targetResult, result.message);

    } else if (result.achieved) {

        showMessage(
            targetResult,
            "Your target has already been achieved."
        );

    } else if (result.achievable === false) {

        showMessage(
            targetResult,
            "This target is not achievable with the remaining credits."
        );

    } else {

        showMessage(
            targetResult,
            `You need an average SGPA of ${formatNumber(result.requiredSGPA)}.`
        );

    }

}


// CGPA to percentage converter
function handlePercentageConversion() {

    const cgpa = Number(percentageCGPA.value);

    const multiplier = Number(
        percentageMultiplier.value
    );

    if (
        percentageCGPA.value === "" ||
        percentageMultiplier.value === ""
    ) {

        showMessage(
            percentageResult,
            "Please enter both values."
        );

        return;
    }

    const percentage = convertToPercentage(
        cgpa,
        multiplier
    );

    if (percentage === null) {

        showMessage(
            percentageResult,
            "Enter a CGPA between 0 and 10 and multiplier between 9 and 10."
        );

        return;
    }

    showMessage(
        percentageResult,
        `Percentage: ${formatNumber(percentage)}%`
    );

}


// Theme toggle
function handleThemeToggle() {

    const button =
        document.getElementById("theme-toggle");

    const isDark =
        document.documentElement.getAttribute("data-theme") !== "dark";

    document.documentElement.setAttribute(
        "data-theme",
        isDark ? "dark" : "light"
    );

    button.textContent =
        isDark ? "Light Mode" : "Dark Mode";

    button.setAttribute(
        "aria-pressed",
        String(isDark)
    );

}


// Simulated server error switch
function handleServerErrorToggle() {

    const checkbox =
        document.getElementById("simulate-server-error");

    setSimulateServerError(checkbox.checked);

    if (checkbox.checked) {

        showToast(
            "Server error simulation enabled for the next API call.",
            "warning"
        );

    }

}


// Connect all events
function connectEvents() {

    departmentSelect.addEventListener(
        "change",
        loadRegulations
    );

    regulationSelect.addEventListener(
        "change",
        selectCurriculum
    );

    document.querySelectorAll("[data-semester]")
        .forEach(button => {

            button.addEventListener("click", () => {

                selectedSemester =
                    Number(button.dataset.semester);

                renderSubjects();

            });

        });

    document.getElementById("calculate-sgpa")
        .addEventListener("click", handleSGPA);

    document.getElementById("save-arrear-grades")
        .addEventListener("click", handleSaveArrears);

    document.getElementById("calculate-target")
        .addEventListener("click", handleTargetCalculation);

    document.getElementById("convert-percentage")
        .addEventListener("click", handlePercentageConversion);

    document.getElementById("theme-toggle")
        .addEventListener("click", handleThemeToggle);

    document.getElementById("simulate-server-error")
        .addEventListener("change", handleServerErrorToggle);

}


// Start application
connectEvents();
initializeApp();
