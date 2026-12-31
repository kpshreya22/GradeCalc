
/*
  GradeCalc - Curriculum Data
  College: SKCET
  Regulation: R2025
  Batch: 2025-2029

  CSE: Existing curriculum
  IT and ECE: Sample curricula for demonstration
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

const createSemesters = (subjects) =>
    Object.fromEntries(
        subjects.map((semesterSubjects, index) => [
            index + 1,
            {
                semester: index + 1,
                verified: true,
                subjects: semesterSubjects
            }
        ])
    );

const subject = (code, name, credits, type = "Theory") => ({
    code, name, credits, type
});

export const curricula = [

    // COMPUTER SCIENCE AND ENGINEERING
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
                    subject("25ENC01", "Business Communication and Value Science", 3),
                    subject("25MA102", "Mathematical Foundation for Computer Science", 4),
                    subject("25CS102", "Digital Principles and System Design", 4),
                    subject("25CS101", "Problem Solving and Programming Paradigms", 3, "Theory with Practical"),
                    subject("25CS103", "C Programming", 3, "Theory with Practical"),
                    subject("25MEC03", "Design Thinking and Idea Lab", 1, "Practical"),
                    subject("25TA101", "Heritage of Tamils", 1, "IKS"),
                    subject("25MC101", "Induction Programme", 0, "Mandatory")
                ]
            },
            2: {
                semester: 2,
                verified: true,
                subjects: [
                    subject("25ITC01", "Modern Computer Architecture", 4),
                    subject("25MSC01", "Materials Science", 3, "Theory with Practical"),
                    subject("25IT201", "Object Oriented Programming Using C++", 3, "Theory with Practical"),
                    subject("25CSC01", "Data Structures", 4, "Theory with Practical"),
                    subject("25CY201", "Applied Statistics Using Python", 4, "Theory with Practical"),
                    subject("25CS202", "Application Development Practices", 2, "Practical"),
                    subject("25TA201", "Tamils and Technology", 1, "IKS"),
                    subject("25IKC01", "Introduction to Indian Knowledge Systems", 2, "IKS"),
                    subject("25MCC11", "Disaster Management and Preparedness", 0, "Mandatory")
                ]
            },
            3: {
                semester: 3,
                verified: true,
                subjects: [
                    subject("25GE301", "Universal Human Values", 3),
                    subject("25CYC01", "Operating Systems", 3, "Theory with Practical"),
                    subject("25ADC01", "Artificial Intelligence and Applications", 3, "Theory with Practical"),
                    subject("25IT301", "Relational Database Management", 4, "Theory with Practical"),
                    subject("25CS301", "Algorithm Design Techniques", 4, "Theory with Practical"),
                    subject("25CS302", "Programming in Java", 3, "Theory with Practical"),
                    subject("25IK301", "Mathematical and Computer Logic for Nyaya Sastra Studies", 2, "IKS"),
                    subject("25SLC01", "Multilingual Practices", 1, "Spoken Language")
                ]
            },
            4: {
                semester: 4,
                verified: true,
                subjects: [
                    subject("25ITC02", "Formal Languages and Automata Theory", 4),
                    subject("25CYC03", "Cybersecurity Essentials", 3),
                    subject("25AMC01", "Machine Learning Techniques", 3, "Theory with Practical"),
                    subject("25CYC02", "Networking and Communication", 3, "Theory with Practical"),
                    subject("25IOC01", "Internet of Things", 3, "Theory with Practical"),
                    subject("25CS401", "Frontend Frameworks", 2, "Practical"),
                    subject("25CS402", "Backend Frameworks", 2, "Practical"),
                    subject("25IK401", "Multilingual and Heritage Computing", 2, "IKS"),
                    subject("25MCC01", "Environmental Sciences", 0, "Mandatory")
                ]
            },
            5: {
                semester: 5,
                verified: true,
                subjects: [
                    subject("25CSC02", "Mobile and Edge Computing", 3),
                    subject("25CSC03", "Quantum Computing", 3),
                    subject("25IT502", "Cryptography and Network Security", 4),
                    subject("25XXXX-PE1", "Professional Elective - I", 3, "Elective"),
                    subject("25XXXX-PE2", "Professional Elective - II", 3, "Elective"),
                    subject("25IT504", "Cloud Infrastructure and Services Management", 2, "Practical"),
                    subject("25CS501", "Mini Project", 3, "Project"),
                    subject("25MCC03", "Indian Constitution", 0, "Mandatory")
                ]
            },
            6: {
                semester: 6,
                verified: true,
                subjects: [
                    subject("25GEC01", "Entrepreneurship and Startups", 3),
                    subject("25CS601", "Advanced Graph Theory", 4),
                    subject("25CS602", "Parallel and Distributed Computing", 4),
                    subject("25IT602", "Mobile Application Development", 3, "Theory with Practical"),
                    subject("25CS603", "Principles of Compiler Design", 4, "Theory with Practical"),
                    subject("25XXXX-PE3", "Professional Elective - III", 3, "Elective"),
                    subject("25XXXX-PE4", "Professional Elective - IV", 3, "Elective"),
                    subject("25CS604", "Prototype Lab", 2, "Project")
                ]
            },
            7: {
                semester: 7,
                verified: true,
                subjects: [
                    subject("25XXXX-OE1", "Open / Emerging / Industrial Elective - I", 3, "Elective"),
                    subject("25XXXX-OE2", "Open / Emerging / Industrial Elective - II", 3, "Elective"),
                    subject("25XXXX-PE5", "Professional Elective - V", 3, "Elective"),
                    subject("25CS701", "Project I", 3, "Project")
                ]
            },
            8: {
                semester: 8,
                verified: true,
                subjects: [
                    subject("25CS801", "Project II", 12, "Project"),
                    subject("25CS802", "Employability Enhancement Skills (Internship)", 2, "Internship")
                ]
            }
        }
    },

    // INFORMATION TECHNOLOGY - SAMPLE CURRICULUM
    {
        department: "IT",
        departmentName: "Information Technology",
        regulation: "R2025",
        batch: "2025-2029",
        semesters: createSemesters([
            [
                subject("25IT101", "Engineering Mathematics", 4),
                subject("25IT102", "Programming Fundamentals", 3, "Theory with Practical"),
                subject("25IT103", "Computer Fundamentals", 3),
                subject("25IT104", "Engineering Physics", 3, "Theory with Practical"),
                subject("25IT105", "Communication Skills", 2),
                subject("25IT106", "Programming Lab", 2, "Practical")
            ],
            [
                subject("25IT201", "Object Oriented Programming", 4, "Theory with Practical"),
                subject("25IT202", "Data Structures", 4, "Theory with Practical"),
                subject("25IT203", "Discrete Mathematics", 3),
                subject("25IT204", "Digital Electronics", 3),
                subject("25IT205", "Database Fundamentals", 3, "Theory with Practical"),
                subject("25IT206", "Data Structures Lab", 2, "Practical")
            ],
            [
                subject("25IT301", "Database Management Systems", 4, "Theory with Practical"),
                subject("25IT302", "Operating Systems", 4, "Theory with Practical"),
                subject("25IT303", "Computer Networks", 3),
                subject("25IT304", "Design and Analysis of Algorithms", 4),
                subject("25IT305", "Java Programming", 3, "Theory with Practical")
            ],
            [
                subject("25IT401", "Software Engineering", 3),
                subject("25IT402", "Web Technologies", 4, "Theory with Practical"),
                subject("25IT403", "Theory of Computation", 3),
                subject("25IT404", "Computer Architecture", 3),
                subject("25IT405", "Python Programming", 3, "Theory with Practical")
            ],
            [
                subject("25IT501", "Cloud Computing", 3),
                subject("25IT502", "Cybersecurity", 3),
                subject("25IT503", "Artificial Intelligence", 4),
                subject("25IT504", "Professional Elective I", 3, "Elective"),
                subject("25IT505", "Mini Project", 3, "Project")
            ],
            [
                subject("25IT601", "Machine Learning", 4),
                subject("25IT602", "Mobile Application Development", 3),
                subject("25IT603", "Distributed Systems", 3),
                subject("25IT604", "Professional Elective II", 3, "Elective"),
                subject("25IT605", "Project Development Lab", 3, "Project")
            ],
            [
                subject("25IT701", "Data Analytics", 3),
                subject("25IT702", "Internet of Things", 3),
                subject("25IT703", "Professional Elective III", 3, "Elective"),
                subject("25IT704", "Project Phase I", 4, "Project")
            ],
            [
                subject("25IT801", "Project Phase II", 12, "Project"),
                subject("25IT802", "Internship", 2, "Internship")
            ]
        ])
    },

    // ELECTRONICS AND COMMUNICATION ENGINEERING - SAMPLE CURRICULUM
    {
        department: "ECE",
        departmentName: "Electronics and Communication Engineering",
        regulation: "R2025",
        batch: "2025-2029",
        semesters: createSemesters([
            [
                subject("25EC101", "Engineering Mathematics", 4),
                subject("25EC102", "Engineering Physics", 3),
                subject("25EC103", "Basic Electrical Engineering", 3),
                subject("25EC104", "Programming Fundamentals", 3, "Theory with Practical"),
                subject("25EC105", "Communication Skills", 2),
                subject("25EC106", "Engineering Graphics", 2, "Practical")
            ],
            [
                subject("25EC201", "Circuit Theory", 4),
                subject("25EC202", "Electronic Devices", 4, "Theory with Practical"),
                subject("25EC203", "Digital Logic Design", 3),
                subject("25EC204", "Engineering Mathematics II", 4),
                subject("25EC205", "C Programming", 3, "Theory with Practical"),
                subject("25EC206", "Electronics Lab", 2, "Practical")
            ],
            [
                subject("25EC301", "Analog Electronics", 4),
                subject("25EC302", "Signals and Systems", 4),
                subject("25EC303", "Electromagnetic Fields", 3),
                subject("25EC304", "Digital Electronics", 3),
                subject("25EC305", "Data Structures", 3, "Theory with Practical")
            ],
            [
                subject("25EC401", "Communication Systems", 4),
                subject("25EC402", "Microprocessors and Microcontrollers", 4),
                subject("25EC403", "Control Systems", 3),
                subject("25EC404", "Digital Signal Processing", 3),
                subject("25EC405", "VLSI Design", 3)
            ],
            [
                subject("25EC501", "Wireless Communication", 3),
                subject("25EC502", "Embedded Systems", 4),
                subject("25EC503", "Computer Networks", 3),
                subject("25EC504", "Professional Elective I", 3, "Elective"),
                subject("25EC505", "Mini Project", 3, "Project")
            ],
            [
                subject("25EC601", "Antenna and Wave Propagation", 3),
                subject("25EC602", "Optical Communication", 3),
                subject("25EC603", "Internet of Things", 3),
                subject("25EC604", "Professional Elective II", 3, "Elective"),
                subject("25EC605", "Embedded Systems Lab", 3, "Practical")
            ],
            [
                subject("25EC701", "Satellite Communication", 3),
                subject("25EC702", "Advanced VLSI Design", 3),
                subject("25EC703", "Professional Elective III", 3, "Elective"),
                subject("25EC704", "Project Phase I", 4, "Project")
            ],
            [
                subject("25EC801", "Project Phase II", 12, "Project"),
                subject("25EC802", "Internship", 2, "Internship")
            ]
        ])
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
