
/*
  GradeCalc - Grade Engine
*/

import { gradePoints } from "./data.js";
import { roundToTwo } from "./utils.js";

// Get the points for a selected grade
export function getGradePoint(grade) {
    return gradePoints[grade] ?? null;
}

// Calculate SGPA for one semester
export function calculateSGPA(subjects, grades) {
    let totalPoints = 0;
    let totalCredits = 0;
    let missingSubjects = 0;

    for (const subject of subjects) {

        // Ignore non-credit subjects
        if (subject.credits === 0) {
            continue;
        }

        const grade = grades[subject.code];

        if (!grade) {
            missingSubjects++;
            continue;
        }

        const points = getGradePoint(grade);

        if (points === null) {
            missingSubjects++;
            continue;
        }

        totalPoints += subject.credits * points;
        totalCredits += subject.credits;
    }

    if (missingSubjects > 0) {
        return {
            complete: false,
            missingSubjects,
            sgpa: null
        };
    }

    if (totalCredits === 0) {
        return {
            complete: false,
            missingSubjects: 0,
            sgpa: null
        };
    }

    return {
        complete: true,
        missingSubjects: 0,
        sgpa: roundToTwo(totalPoints / totalCredits),
        totalCredits,
        totalPoints
    };
}

// Calculate CGPA using cleared subjects only
export function calculateCGPA(allSubjects, grades, reattempts = {}) {
    let totalPoints = 0;
    let earnedCredits = 0;

    for (const subject of allSubjects) {

        if (subject.credits === 0) {
            continue;
        }

        const originalGrade = grades[subject.code];
        const finalGrade =
            reattempts[subject.code] || originalGrade;

        const points = getGradePoint(finalGrade);

        if (points === null || points === 0) {
            continue;
        }

        totalPoints += subject.credits * points;
        earnedCredits += subject.credits;
    }

    return {
        cgpa: earnedCredits > 0
            ? roundToTwo(totalPoints / earnedCredits)
            : null,
        earnedCredits,
        totalPoints
    };
}

// Find subjects with U grade
export function getArrears(subjects, grades, reattempts = {}) {
    return subjects.filter(subject => {
        if (subject.credits === 0) {
            return false;
        }

        const finalGrade =
            reattempts[subject.code] || grades[subject.code];

        return finalGrade === "U";
    });
}

// Create semester summary
export function createSemesterSummary(
    semesterData,
    grades,
    reattempts = {}
) {
    const sgpaResult = calculateSGPA(
        semesterData.subjects,
        grades
    );

    const arrears = getArrears(
        semesterData.subjects,
        grades,
        reattempts
    );

    const registeredCredits = semesterData.subjects
        .reduce((total, subject) =>
            total + subject.credits, 0);

    const earnedCredits = semesterData.subjects
        .filter(subject => {
            const grade =
                reattempts[subject.code] || grades[subject.code];

            return subject.credits > 0 &&
                getGradePoint(grade) > 0;
        })
        .reduce((total, subject) =>
            total + subject.credits, 0);

    return {
        semester: semesterData.semester,
        registeredCredits,
        earnedCredits,
        sgpa: sgpaResult.sgpa,
        complete: sgpaResult.complete,
        arrears: arrears.length
    };
}
