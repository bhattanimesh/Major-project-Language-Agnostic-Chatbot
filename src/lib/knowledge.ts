export const campusKnowledge = [
  {
    category: "Admissions",
    questions: [
      "How to apply for admission?",
      "Admission process for 2026",
      "What are the documents required for admission?"
    ],
    answer: "To apply for admission, visit the official campus portal at https://campus.edu/admissions. You will need your 10th and 12th marksheets, a valid ID proof (Aadhar/Passport), and 4 passport-size photographs. The process for 2026 is fully online."
  },
  {
    category: "Fees",
    questions: [
      "What is the fee for B.Tech?",
      "When is the last date to pay fees?",
      "How to pay the semester fee?"
    ],
    answer: "The annual fee for B.Tech is ₹1,20,000, payable in two installments. The last date for the odd semester fee is August 15th, and for the even semester, it is January 15th. Payments can be made via the student portal using UPI, Net Banking, or Credit/Debit cards."
  },
  {
    category: "Program Details",
    questions: [
      "What courses are offered?",
      "Details about CSE department",
      "Are there any skill development programs?"
    ],
    answer: "We offer undergraduate programs in B.Tech (CSE, ECE, ME, Civil), MBA, and Ph.D. The CSE department is known for its focus on AI/ML and has state-of-the-art labs. We also provide industry-certified skill development programs in Cybersecurity and Cloud Computing."
  },
  {
    category: "Deadlines",
    questions: [
      "Important dates for 2026",
      "When do classes start?",
      "Last date of registration"
    ],
    answer: "The academic session 2026-27 begins on August 1st. The last date for registration is July 15th. Mid-semester exams are scheduled for the second week of October."
  },
  {
    category: "Placement & Internships",
    questions: [
      "What is the average package?",
      "Which companies visit the campus?",
      "Internship opportunities for 3rd year",
      "Placement cell contact"
    ],
    answer: "The average package for the 2024-25 batch was ₹6.5 LPA, with the highest reaching ₹28 LPA from Google. Top recruiters include TCS, Infosys, Amazon, and Capgemini. The Placement Cell is located in Block-A, 1st floor, and can be reached at placement@campus.edu."
  },
  {
    category: "Hostel & Mess",
    questions: [
      "Is hostel mandatory?",
      "Hostel fee structure",
      "Mess menu and timings",
      "Laundry facilities"
    ],
    answer: "Hostel is optional for local residents but recommended for others. Annual hostel fee (Incl. Mess) is ₹95,000 for triple sharing. Mess provides 4 meals a day. Timings: Breakfast (8-9:30 AM), Lunch (1-2:30 PM), Snacks (5-6 PM), Dinner (8-9:30 PM)."
  },
  {
    category: "Library & IT Resources",
    questions: [
      "Library opening hours",
      "How to access digital library?",
      "Wi-Fi password for students",
      "Computer lab rules"
    ],
    answer: "The Central Library is open from 8:00 AM to 10:00 PM. Digital library (E-Resources) can be accessed via the Intranet portal using your Roll No. Student Wi-Fi is available across campus ('Campus_Connect'); login with your student portal credentials."
  },
  {
    category: "Scholarships & Financial Aid",
    questions: [
      "Merit scholarship eligibility",
      "How to apply for fee waiver?",
      "State government scholarship dates"
    ],
    answer: "Merit scholarships are awarded to students with >90% in PCM (First Year) or >9.0 CGPA (Subsequent Years). Fee waivers are available for students with family income less than ₹3 LPA. Applications open in September each year."
  }
];

export const getRelevantContext = (query: string) => {
  if (!query) return "General campus information provided in the prompt.";
  const lowerQuery = query.toLowerCase();
  
  // Use a slightly more robust matching for a professional project
  const relevantParts = campusKnowledge.filter(item => {
    const isCategoryMatch = item.category.toLowerCase().split(' ').some(word => lowerQuery.includes(word));
    const isQuestionMatch = item.questions.some(q => 
      q.toLowerCase().split(' ').filter(w => w.length > 3).some(word => lowerQuery.includes(word))
    );
    const isAnswerMatch = item.answer.toLowerCase().includes(lowerQuery);
    
    return isCategoryMatch || isQuestionMatch || isAnswerMatch;
  });
  
  if (relevantParts.length > 0) {
    return relevantParts.map(p => `### ${p.category} Information\n${p.answer}`).join("\n\n---\n\n");
  }
  
  return "Query outside specialized institutional knowledge base. Advise the student to visit the Registrar's office or call support.";
};
