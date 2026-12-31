
/*
  GradeCalc - Curriculum Data
  College: SKCET
  Department: Computer Science and Engineering
  Regulation: R2025
  Batch: 2025-2029
*/

export const gradePoints = {
    "O": 10,
    "A+": 9,
    "A": 8,
    "B+": 7,
    "B": 6,
    "C": 5,
    "U": 0
};

export const curricula = [
    {
        department: "CSE",
        departmentName: "Computer Science and Engineering",
        regulation: "R2025",
        batch: "2025-2029",

        semesters: {
            1: {
                semester: 1,
                verified: true,
                subjects: [
                    { code: "25ENC01", name: "Business Communication and Value Science", credits: 3, type: "Theory" },
                    { code: "25MA102", name: "Mathematical Foundation for Computer Science", credits: 4, type: "Theory" },
                    { code: "25CS102", name: "Digital Principles and System Design", credits: 4, type: "Theory" },
                    { code: "25CS101", name: "Problem Solving and Programming Paradigms", credits: 3, type: "Theory with Practical" },
                    { code: "25CS103", name: "C Programming", credits: 3, type: "Theory with Practical" },
                    { code: "25MEC03", name: "Design Thinking and Idea Lab", credits: 1, type: "Practical" },
                    { code: "25TA101", name: "Heritage of Tamils", credits: 1, type: "IKS" },
                    { code: "25MC101", name: "Induction Programme", credits: 0, type: "Mandatory" }
                ]
            },

            2: {
                semester: 2,
                verified: true,
                subjects: [
                    { code: "25ITC01", name: "Modern Computer Architecture", credits: 4, type: "Theory" },
                    { code: "25MSC01", name: "Materials Science", credits: 3, type: "Theory with Practical" },
                    { code: "25IT201", name: "Object Oriented Programming Using C++", credits: 3, type: "Theory with Practical" },
                    { code: "25CSC01", name: "Data Structures", credits: 4, type: "Theory with Practical" },
                    { code: "25CY201", name: "Applied Statistics Using Python", credits: 4, type: "Theory with Practical" },
                    { code: "25CS202", name: "Application Development Practices", credits: 2, type: "Practical" },
                    { code: "25TA201", name: "Tamils and Technology", credits: 1, type: "IKS" },
                    { code: "25IKC01", name: "Introduction to Indian Knowledge Systems", credits: 2, type: "IKS" },
                    { code: "25MCC11", name: "Disaster Management and Preparedness", credits: 0, type: "Mandatory" }
                ]
            },

            3: {
                semester: 3,
                verified: true,
                subjects: [
                    { code: "25GE301", name: "Universal Human Values", credits: 3, type: "Theory" },
                    { code: "25CYC01", name: "Operating Systems", credits: 3, type: "Theory with Practical" },
                    { code: "25ADC01", name: "Artificial Intelligence and Applications", credits: 3, type: "Theory with Practical" },
                    { code: "25IT301", name: "Relational Database Management", credits: 4, type: "Theory with Practical" },
                    { code: "25CS301", name: "Algorithm Design Techniques", credits: 4, type: "Theory with Practical" },
                    { code: "25CS302", name: "Programming in Java", credits: 3, type: "Theory with Practical" },
                    { code: "25IK301", name: "Course on Mathematical and Computer Logic for Nyaya Sastra Studies", credits: 2, type: "IKS" },
                    { code: "25SLC01", name: "Multilingual Practices", credits: 1, type: "Spoken Language" }
                ]
            },

            4: {
                semester: 4,
                verified: true,
                subjects: [
                    { code: "25ITC02", name: "Formal Languages and Automata Theory", credits: 4, type: "Theory" },
                    { code: "25CYC03", name: "Cybersecurity Essentials", credits: 3, type: "Theory" },
                    { code: "25AMC01", name: "Machine Learning Techniques", credits: 3, type: "Theory with Practical" },
                    { code: "25CYC02", name: "Networking and Communication", credits: 3, type: "Theory with Practical" },
                    { code: "25IOC01", name: "Internet of Things", credits: 3, type: "Theory with Practical" },
                    { code: "25CS401", name: "Frontend Frameworks", credits: 2, type: "Practical" },
                    { code: "25CS402", name: "Backend Frameworks", credits: 2, type: "Practical" },
                    { code: "25IK401", name: "Multilingual and Heritage Computing", credits: 2, type: "IKS" },
                    { code: "25MCC01", name: "Environmental Sciences", credits: 0, type: "Mandatory" }
                ]
            },

            5: {
                semester: 5,
                verified: true,
                subjects: [
                    { code: "25CSC02", name: "Mobile and Edge Computing", credits: 3, type: "Theory" },
                    { code: "25CSC03", name: "Quantum Computing", credits: 3, type: "Theory" },
                    { code: "25IT502", name: "Cryptography and Network Security", credits: 4, type: "Theory" },
                    { code: "25XXXX-PE1", name: "Professional Elective - I", credits: 3, type: "Elective" },
                    { code: "25XXXX-PE2", name: "Professional Elective - II", credits: 3, type: "Elective" },
                    { code: "25IT504", name: "Cloud Infrastructure and Services Management", credits: 2, type: "Practical" },
                    { code: "25CS501", name: "Mini Project", credits: 3, type: "Project" },
                    { code: "25MCC03", name: "Indian Constitution", credits: 0, type: "Mandatory" }
                ]
            },

            6: {
                semester: 6,
                verified: true,
                subjects: [
                    { code: "25GEC01", name: "Entrepreneurship and Startups", credits: 3, type: "Theory" },
                    { code: "25CS601", name: "Advanced Graph Theory", credits: 4, type: "Theory" },
                    { code: "25CS602", name: "Parallel and Distributed Computing", credits: 4, type: "Theory" },
                    { code: "25IT602", name: "Mobile Application Development", credits: 3, type: "Theory with Practical" },
                    { code: "25CS603", name: "Principles of Compiler Design", credits: 4, type: "Theory with Practical" },
                    { code: "25XXXX-PE3", name: "Professional Elective - III", credits: 3, type: "Elective" },
                    { code: "25XXXX-PE4", name: "Professional Elective - IV", credits: 3, type: "Elective" },
                    { code: "25CS604", name: "Prototype Lab", credits: 2, type: "Project" }
                ]
            },

            7: {
                semester: 7,
                verified: true,
                subjects: [
                    { code: "25XXXX-OE1", name: "Open / Emerging / Industrial Elective - I", credits: 3, type: "Elective" },
                    { code: "25XXXX-OE2", name: "Open / Emerging / Industrial Elective - II", credits: 3, type: "Elective" },
                    { code: "25XXXX-PE5", name: "Professional Elective - V", credits: 3, type: "Elective" },
                    { code: "25CS701", name: "Project I", credits: 3, type: "Project" }
                ]
            },

            8: {
                semester: 8,
                verified: true,
                subjects: [
                    { code: "25CS801", name: "Project II", credits: 12, type: "Project" },
                    { code: "25CS802", name: "Employability Enhancement Skills (Internship)", credits: 2, type: "Internship" }
                ]
            }
        }
    }
];

export function getCurriculum(department, regulation) {
    return curricula.find(item =>
        item.department === department &&
        item.regulation === regulation
    );
}

export function getSubjects(department, regulation, semester) {
    const curriculum = getCurriculum(department, regulation);

    if (!curriculum) {
        return [];
    }

    const semesterData = curriculum.semesters[semester];

    if (!semesterData || !semesterData.verified) {
        return [];
    }

    return semesterData.subjects;
}
