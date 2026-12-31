
/*
  GradeCalc - Planner Module
*/

import { roundToTwo } from "./utils.js";
import { getArrears } from "./grades.js";

// Calculate the required average SGPA
export function calculateRequiredSGPA(
    targetCGPA,
    earnedCredits,
    currentPoints,
    remainingCredits
) {
    if (
        targetCGPA < 5 ||
        targetCGPA > 10 ||
        remainingCredits <= 0 ||
        earnedCredits < 0 ||
        currentPoints < 0
    ) {
        return {
            valid: false,
            message: "Please enter valid planner values."
        };
    }

    const requiredPoints =
        targetCGPA * (earnedCredits + remainingCredits)
        - currentPoints;

    const requiredSGPA =
        requiredPoints / remainingCredits;

    if (requiredSGPA <= 0) {
        return {
            valid: true,
            achieved: true,
            message: "Already achieved."
        };
    }

    if (requiredSGPA > 10) {
        return {
            valid: true,
            achievable: false,
            message: "Not achievable."
        };
    }

    return {
        valid: true,
        achievable: true,
        requiredSGPA: roundToTwo(requiredSGPA),
        message:
            `You need an average SGPA of ${roundToTwo(requiredSGPA)}.`
    };
}

// Convert CGPA into percentage
export function convertToPercentage(cgpa, multiplier = 10) {
    if (
        !Number.isFinite(cgpa) ||
        !Number.isFinite(multiplier) ||
        cgpa < 0 ||
        cgpa > 10 ||
        multiplier < 9 ||
        multiplier > 10
    ) {
        return null;
    }

    return roundToTwo(cgpa * multiplier);
}

// Get arrears for all semesters
export function getAllArrears(
    allSubjects,
    grades,
    reattempts = {}
) {
    return getArrears(
        allSubjects,
        grades,
        reattempts
    );
}

// Record a re-attempt grade
export function updateReattempt(
    reattempts,
    subjectCode,
    newGrade
) {
    const validGrades = ["O", "A+", "A", "B+", "B", "C", "U"];

    if (!validGrades.includes(newGrade)) {
        throw new Error("Invalid re-attempt grade.");
    }

    return {
        ...reattempts,
        [subjectCode]: newGrade
    };
}
