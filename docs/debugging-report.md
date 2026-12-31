

# GradeCalc – Debugging Report

## 1. Introduction

This report describes the development and testing issues identified while developing the GradeCalc SGPA and CGPA Calculator. It includes the problems, their causes, solutions, and verification results.

## 2. Bugs and Issues Identified

### Bug 1: Curriculum Dropdown Not Loading

**Problem:**

Initially, the department and curriculum dropdown did not display the expected options.

**Cause:**

The mock API was not returning the curriculum data correctly to the application.

**Solution:**

Updated the mock API implementation to return curriculum data using JavaScript Promises with a simulated delay.

**Verification:**

After updating the API implementation, the curriculum options appeared correctly in the dropdown.

### Bug 2: Incorrect Remaining Credit Calculation in Target CGPA Planner

**Problem:**

The Target CGPA Planner required verification of the remaining academic credits before calculating the required SGPA.

**Cause:**

The remaining credit calculation depended on the curriculum subject data and the grades entered by the student.

**Solution:**

Updated and checked the curriculum data and the remaining-credit calculation so that completed and ungraded subjects were handled appropriately.

**Verification:**

Tested the planner using a target CGPA of 9.00 and confirmed that it displayed the required SGPA correctly.

### Bug 3: CGPA-to-Percentage Conversion Verification

**Problem:**

The CGPA-to-Percentage Converter needed to be checked to ensure that the percentage was calculated using the selected multiplier.

**Cause:**

The conversion result depends on both the entered CGPA and the selected multiplier.

**Solution:**

Verified the conversion formula using the entered CGPA and multiplier values.

**Verification:**

Tested with CGPA = 9.00 and multiplier = 10. The converter displayed the expected result of 90%.

## 3. Conclusion

During the development of GradeCalc, different issues were identified and checked through testing. The necessary corrections and verifications helped improve the functionality and reliability of the application.

The debugging process also helped in understanding JavaScript functions, API handling, academic calculations, and application testing.

