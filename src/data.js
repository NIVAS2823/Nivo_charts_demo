// STUDENT DEMOGRAPHICS (12 classes)
export const studentDemographics = [
  { class: 'Grade 1', Male: 35, Female: 32, Other: 1 },
  { class: 'Grade 2', Male: 38, Female: 34, Other: 0 },
  { class: 'Grade 3', Male: 42, Female: 38, Other: 2 },
  { class: 'Grade 4', Male: 40, Female: 44, Other: 1 },
  { class: 'Grade 5', Male: 45, Female: 46, Other: 0 },
  { class: 'Grade 6', Male: 48, Female: 50, Other: 2 },
  { class: 'Grade 7', Male: 52, Female: 49, Other: 2 },
  { class: 'Grade 8', Male: 55, Female: 54, Other: 1 },
  { class: 'Grade 9', Male: 60, Female: 58, Other: 2 },
  { class: 'Grade 10', Male: 62, Female: 61, Other: 0 },
  { class: 'Grade 11', Male: 64, Female: 63, Other: 3 },
  { class: 'Grade 12', Male: 68, Female: 65, Other: 1 },
];

// MONTHLY ATTENDANCE TREND (5 months, 12 classes)
export const monthlyAttendance = [
  {
    id: 'Grade 1',
    data: [
      { x: 'Jan', y: 89 }, { x: 'Feb', y: 90 }, { x: 'Mar', y: 91 }, { x: 'Apr', y: 92 }, { x: 'May', y: 90 },
    ],
  },
  {
    id: 'Grade 2',
    data: [
      { x: 'Jan', y: 88 }, { x: 'Feb', y: 87 }, { x: 'Mar', y: 89 }, { x: 'Apr', y: 90 }, { x: 'May', y: 88 },
    ],
  },
  {
    id: 'Grade 3',
    data: [
      { x: 'Jan', y: 92 }, { x: 'Feb', y: 93 }, { x: 'Mar', y: 94 }, { x: 'Apr', y: 92 }, { x: 'May', y: 95 },
    ],
  },
  {
    id: 'Grade 4',
    data: [
      { x: 'Jan', y: 85 }, { x: 'Feb', y: 87 }, { x: 'Mar', y: 88 }, { x: 'Apr', y: 86 }, { x: 'May', y: 87 },
    ],
  },
  {
    id: 'Grade 5',
    data: [
      { x: 'Jan', y: 93 }, { x: 'Feb', y: 94 }, { x: 'Mar', y: 95 }, { x: 'Apr', y: 93 }, { x: 'May', y: 94 },
    ],
  },
  {
    id: 'Grade 6',
    data: [
      { x: 'Jan', y: 90 }, { x: 'Feb', y: 91 }, { x: 'Mar', y: 92 }, { x: 'Apr', y: 90 }, { x: 'May', y: 91 },
    ],
  },
  {
    id: 'Grade 7',
    data: [
      { x: 'Jan', y: 91 }, { x: 'Feb', y: 92 }, { x: 'Mar', y: 93 }, { x: 'Apr', y: 94 }, { x: 'May', y: 92 },
    ],
  },
  {
    id: 'Grade 8',
    data: [
      { x: 'Jan', y: 87 }, { x: 'Feb', y: 89 }, { x: 'Mar', y: 90 }, { x: 'Apr', y: 88 }, { x: 'May', y: 89 },
    ],
  },
  {
    id: 'Grade 9',
    data: [
      { x: 'Jan', y: 94 }, { x: 'Feb', y: 95 }, { x: 'Mar', y: 96 }, { x: 'Apr', y: 95 }, { x: 'May', y: 93 },
    ],
  },
  {
    id: 'Grade 10',
    data: [
      { x: 'Jan', y: 88 }, { x: 'Feb', y: 89 }, { x: 'Mar', y: 90 }, { x: 'Apr', y: 88 }, { x: 'May', y: 87 },
    ],
  },
  {
    id: 'Grade 11',
    data: [
      { x: 'Jan', y: 95 }, { x: 'Feb', y: 93 }, { x: 'Mar', y: 94 }, { x: 'Apr', y: 95 }, { x: 'May', y: 96 },
    ],
  },
  {
    id: 'Grade 12',
    data: [
      { x: 'Jan', y: 96 }, { x: 'Feb', y: 95 }, { x: 'Mar', y: 97 }, { x: 'Apr', y: 96 }, { x: 'May', y: 97 },
    ],
  },
];

// CLASS RESULTS (12 classes)
export const classResults = [
  { class: 'Grade 1', 'Average Score': 74, 'Highest Score': 98, 'Lowest Score': 45 },
  { class: 'Grade 2', 'Average Score': 76, 'Highest Score': 99, 'Lowest Score': 52 },
  { class: 'Grade 3', 'Average Score': 78, 'Highest Score': 96, 'Lowest Score': 50 },
  { class: 'Grade 4', 'Average Score': 80, 'Highest Score': 95, 'Lowest Score': 54 },
  { class: 'Grade 5', 'Average Score': 82, 'Highest Score': 97, 'Lowest Score': 55 },
  { class: 'Grade 6', 'Average Score': 83, 'Highest Score': 98, 'Lowest Score': 58 },
  { class: 'Grade 7', 'Average Score': 84, 'Highest Score': 99, 'Lowest Score': 60 },
  { class: 'Grade 8', 'Average Score': 85, 'Highest Score': 100, 'Lowest Score': 62 },
  { class: 'Grade 9', 'Average Score': 87, 'Highest Score': 99, 'Lowest Score': 64 },
  { class: 'Grade 10', 'Average Score': 88, 'Highest Score': 100, 'Lowest Score': 65 },
  { class: 'Grade 11', 'Average Score': 89, 'Highest Score': 98, 'Lowest Score': 67 },
  { class: 'Grade 12', 'Average Score': 91, 'Highest Score': 100, 'Lowest Score': 69 },
];

// FEE COLLECTION PIE CHART (KEEPING SAME)
export const feeCollection = [
  {
    id: 'Paid',
    label: 'Paid',
    value: 75,
    color: 'hsl(120, 70%, 50%)',
  },
  {
    id: 'Partially Paid',
    label: 'Partially Paid',
    value: 15,
    color: 'hsl(60, 70%, 50%)',
  },
  {
    id: 'Pending',
    label: 'Pending',
    value: 10,
    color: 'hsl(0, 70%, 50%)',
  },
];

// SUBJECTS PERFORMANCE (keeping original sample)
export const studentPerformance = [
  { subject: 'Math', 'Student A': 85, 'Student B': 70, 'Student C': 95 },
  { subject: 'Science', 'Student A': 90, 'Student B': 80, 'Student C': 88 },
  { subject: 'English', 'Student A': 75, 'Student B': 92, 'Student C': 80 },
  { subject: 'History', 'Student A': 80, 'Student B': 85, 'Student C': 70 },
  { subject: 'Art', 'Student A': 95, 'Student B': 78, 'Student C': 92 },
];
