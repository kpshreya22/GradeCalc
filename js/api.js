
/*
  GradeCalc - Mock API
  Handles curriculum loading and grade storage.
  Simulates server delay and server errors.
*/

import { curricula } from "./data.js";

// Simulated server error setting
let simulateServerError = false;

// Simulated server delay
const SERVER_DELAY = 500;

// Generate a storage key for each student
function getStorageKey(studentId) {
    return `gradecalc_${studentId}`;
}

// Simulate API delay and server errors
function simulateRequest(data) {

    return new Promise((resolve, reject) => {

        setTimeout(() => {

            if (simulateServerError) {

                simulateServerError = false;

                reject(
                    new Error("Simulated server error")
                );

                return;
            }

            resolve(data);

        }, SERVER_DELAY);

    });

}


// 1. Get available curricula
export function getCurricula() {

    return simulateRequest(curricula);

}


// 2. Save student grades
export function saveGrades(studentId, gradeData) {

    return simulateRequest(null).then(() => {

        localStorage.setItem(
            getStorageKey(studentId),
            JSON.stringify(gradeData)
        );

        return {
            success: true,
            message: "Grades saved successfully"
        };

    });

}


// 3. Load previously saved grades
export function loadGrades(studentId) {

    return simulateRequest(null).then(() => {

        const savedData = localStorage.getItem(
            getStorageKey(studentId)
        );

        if (savedData) {

            return JSON.parse(savedData);

        }

        return {
            department: "",
            regulation: "",
            grades: {},
            reattempts: {}
        };

    });

}


// 4. Enable or disable simulated server errors
export function setSimulateServerError(enabled) {

    simulateServerError = enabled;

}
