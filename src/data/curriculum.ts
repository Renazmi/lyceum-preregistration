import type { Department } from '../types/registration'

/**
 * Official program curricula, transcribed from the institutional curriculum documents
 * (Academic Year 2026–2027). Reference data only: no grades, students, or records live here.
 */

export type CurriculumSubject = {
  code: string
  description: string
  units: number
  prerequisites: string
}

export type CurriculumTerm = {
  yearLevel: string
  semester: string
  subjects: CurriculumSubject[]
}

const NONE = 'None'

const BECED_CURRICULUM: CurriculumTerm[] = [
  {
    yearLevel: 'First Year',
    semester: 'First Semester',
    subjects: [
      { code: 'ECE 1', description: 'Foundations of Early Childhood Education', units: 3, prerequisites: NONE },
      {
        code: 'PED 1',
        description: 'The Child and Adolescent Learner and Learning Principles',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'PED 2', description: 'The Teaching Profession', units: 3, prerequisites: NONE },
      { code: 'PED 3', description: 'Assessment of Learning 1', units: 3, prerequisites: NONE },
      {
        code: 'HERI',
        description: 'Heritage, Indigenous, and Peace Education for Nation-Building',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'USEL', description: 'Understanding the Self', units: 3, prerequisites: NONE },
      { code: 'ETHICS', description: 'Ethics', units: 3, prerequisites: NONE },
      { code: 'LTS 1', description: 'Literacy Training Service 1', units: 3, prerequisites: NONE },
      { code: 'MOVE', description: 'Movement Competency Training', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'First Year',
    semester: 'Second Semester',
    subjects: [
      { code: 'ECE 2', description: 'Child Development', units: 3, prerequisites: 'PED 1, ECE 1' },
      { code: 'PED 4', description: 'Facilitating Learner-Centered Teaching', units: 3, prerequisites: 'PED 1' },
      { code: 'PED 5', description: 'Assessment of Learning 2', units: 3, prerequisites: 'PED 3' },
      { code: 'CRSD', description: 'Community Resilience and Sustainable Development', units: 3, prerequisites: NONE },
      { code: 'GENSOC', description: 'Gender and Society', units: 3, prerequisites: NONE },
      { code: 'ART', description: 'Art Appreciation', units: 3, prerequisites: NONE },
      { code: 'LTS 2', description: 'Literacy Training Service 2', units: 3, prerequisites: 'LTS 1' },
      { code: 'EXER', description: 'Exercise-Based Fitness Activities', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Second Year',
    semester: 'First Semester',
    subjects: [
      {
        code: 'ECE 3',
        description: 'Play and Developmentally Appropriate Practices in Early Childhood Education',
        units: 3,
        prerequisites: 'ECE 1',
      },
      {
        code: 'ECE 4',
        description: 'Content and Pedagogy in the Mother Tongue-Based Multilingual Education',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'PED 6', description: 'Foundation of Special and Inclusive Education', units: 3, prerequisites: NONE },
      { code: 'ENVI', description: 'Environmental Science', units: 3, prerequisites: NONE },
      { code: 'PURCOM', description: 'Purposive Communication', units: 3, prerequisites: NONE },
      { code: 'CONT', description: 'The Contemporary World', units: 3, prerequisites: NONE },
      { code: 'STS', description: 'Science, Technology and Society', units: 3, prerequisites: NONE },
      { code: 'GROUP', description: 'Group Exercise', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Second Year',
    semester: 'Second Semester',
    subjects: [
      {
        code: 'ECE 5',
        description: 'Creative Arts, Music, and Movement in Early Childhood Education',
        units: 3,
        prerequisites: NONE,
      },
      {
        code: 'ECE 6',
        description: 'Inclusive Education in Early Childhood Settings',
        units: 3,
        prerequisites: 'PED 6',
      },
      { code: 'ECE 7', description: "Children's Literature", units: 3, prerequisites: NONE },
      {
        code: 'PED 8',
        description: 'Building and Enhancing New Literacies Across the Curriculum',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'RIZAL', description: 'Life and Works of Rizal', units: 3, prerequisites: NONE },
      { code: 'RPH', description: 'Readings in Philippine History', units: 3, prerequisites: NONE },
      { code: 'MMW', description: 'Mathematics in the Modern World', units: 3, prerequisites: NONE },
      { code: 'DANCE', description: 'Dance', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Third Year',
    semester: 'First Semester',
    subjects: [
      {
        code: 'ECE 8',
        description: "Assessment of Children's Development and Learning",
        units: 3,
        prerequisites: 'PED 5',
      },
      { code: 'ECE 9', description: 'Literacy Development', units: 3, prerequisites: 'ECE 4, PED 8' },
      {
        code: 'ECE 10',
        description: 'Social Studies for Early Childhood Education',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'ECE 12', description: 'Science in Early Childhood Education', units: 3, prerequisites: NONE },
      { code: 'ECE 13', description: 'Numeracy Development', units: 3, prerequisites: NONE },
      {
        code: 'PED 9',
        description: 'The Teacher and the Community, School Culture and Organizational Leadership',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'PED 10', description: 'The Teacher and the School Curriculum', units: 3, prerequisites: NONE },
      { code: 'PED 7', description: 'Technology for Teaching and Learning 1', units: 3, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Third Year',
    semester: 'Second Semester',
    subjects: [
      { code: 'ECE 14', description: 'Health, Nutrition and Safety', units: 3, prerequisites: NONE },
      {
        code: 'ECE 15',
        description: "Guiding Children's Behavior and Moral Development",
        units: 3,
        prerequisites: NONE,
      },
      { code: 'ECE 16', description: 'Infant and Toddler Programs', units: 3, prerequisites: NONE },
      { code: 'ECE 17', description: 'Early Learning Environment', units: 3, prerequisites: NONE },
      {
        code: 'ECE 11',
        description: 'TTL 2 - Utilization of Instructional Technology in Early Childhood Education',
        units: 3,
        prerequisites: 'PED 7',
      },
      { code: 'PED 11', description: 'Field Study 1', units: 3, prerequisites: 'PED 1-6, PED 8-10' },
      { code: 'LIE', description: 'Living in the IT Era', units: 3, prerequisites: NONE },
      { code: 'TECH', description: 'Technopreneurship', units: 3, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Fourth Year',
    semester: 'First Semester',
    subjects: [
      {
        code: 'ECE 18',
        description: 'Management of Early Childhood Education Program',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'ECE 19', description: 'Family, School and Community Partnership', units: 3, prerequisites: NONE },
      { code: 'ECE 20', description: 'Early Childhood Education Curriculum Models', units: 3, prerequisites: 'PED 10' },
      { code: 'ECE 21', description: 'Research in Early Childhood Education', units: 3, prerequisites: NONE },
      { code: 'SPEC 1', description: 'Integrative Teaching Strategies', units: 3, prerequisites: 'PED 5, ECE 5' },
      { code: 'PED 12', description: 'Field Study 2', units: 3, prerequisites: 'PED 11' },
    ],
  },
  {
    yearLevel: 'Fourth Year',
    semester: 'Second Semester',
    subjects: [
      { code: 'PED 13', description: 'Teaching Internship', units: 6, prerequisites: 'ECE 1-20, PED 1-12' },
    ],
  },
]

const BPA_CURRICULUM: CurriculumTerm[] = [
  {
    yearLevel: 'First Year',
    semester: 'First Semester',
    subjects: [
      { code: 'PA 1', description: 'Introduction to Public Administration', units: 3, prerequisites: NONE },
      {
        code: 'HERI',
        description: 'Heritage, Indigenous, and Peace Education for Nation-Building',
        units: 3,
        prerequisites: NONE,
      },
      { code: 'USEL', description: 'Understanding the Self', units: 3, prerequisites: NONE },
      { code: 'ETHICS', description: 'Ethics', units: 3, prerequisites: NONE },
      { code: 'CWTS 1', description: 'Civic Welfare Training Service 1', units: 3, prerequisites: NONE },
      { code: 'MOVE', description: 'Movement Competency Training', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'First Year',
    semester: 'Second Semester',
    subjects: [
      {
        code: 'PA 2',
        description: 'Philippine Administrative Thought and Institutions',
        units: 3,
        prerequisites: 'PA 1',
      },
      { code: 'CRSD', description: 'Community Resilience and Sustainable Development', units: 3, prerequisites: NONE },
      { code: 'GENSOC', description: 'Gender and Society', units: 3, prerequisites: NONE },
      { code: 'ART', description: 'Art Appreciation', units: 3, prerequisites: NONE },
      { code: 'CWTS 2', description: 'Civic Welfare Training Service 2', units: 3, prerequisites: 'CWTS 1' },
      { code: 'EXER', description: 'Exercise-Based Fitness Activities', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Second Year',
    semester: 'First Semester',
    subjects: [
      { code: 'PA 3', description: 'Human Behavior in Organization', units: 3, prerequisites: NONE },
      { code: 'PA 4', description: 'Organization and Management', units: 3, prerequisites: 'PA 1' },
      { code: 'ENVI', description: 'Environmental Science', units: 3, prerequisites: NONE },
      { code: 'PURCOM', description: 'Purposive Communication', units: 3, prerequisites: NONE },
      { code: 'CONT', description: 'The Contemporary World', units: 3, prerequisites: NONE },
      { code: 'STS', description: 'Science, Technology and Society', units: 3, prerequisites: NONE },
      { code: 'GROUP', description: 'Group Exercise', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Second Year',
    semester: 'Second Semester',
    subjects: [
      { code: 'PA 5', description: 'Public Personnel Administration', units: 3, prerequisites: 'PA 1' },
      { code: 'PA 6', description: 'Office and Systems Management', units: 3, prerequisites: NONE },
      { code: 'SC 2', description: 'Basic Accounting', units: 3, prerequisites: NONE },
      { code: 'RIZAL', description: 'Life and Works of Rizal', units: 3, prerequisites: NONE },
      { code: 'RPH', description: 'Readings in Philippine History', units: 3, prerequisites: NONE },
      { code: 'MMW', description: 'Mathematics in the Modern World', units: 3, prerequisites: NONE },
      { code: 'DANCE', description: 'Dance', units: 2, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Third Year',
    semester: 'First Semester',
    subjects: [
      { code: 'PA 7', description: 'Governance and Development', units: 3, prerequisites: NONE },
      { code: 'PA 8', description: 'Public Policy and Program Administration', units: 3, prerequisites: 'PA 1' },
      { code: 'PA 9', description: 'Administrative Law', units: 3, prerequisites: 'PA 1' },
      { code: 'PA 10', description: 'Leadership and Decision Making', units: 3, prerequisites: NONE },
      { code: 'SC 3', description: 'Elementary Statistics', units: 3, prerequisites: 'MMW' },
      { code: 'ELEC 1', description: 'Elective 1', units: 3, prerequisites: NONE },
      { code: 'SC 1', description: 'Psychology', units: 3, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Third Year',
    semester: 'Second Semester',
    subjects: [
      { code: 'PA 11', description: 'Politics and Administration', units: 3, prerequisites: 'PA 2' },
      { code: 'PA 12', description: 'Public Fiscal Administration', units: 3, prerequisites: 'PA 1' },
      { code: 'PA 13', description: 'Ethics and Accountability in the Public Service', units: 3, prerequisites: NONE },
      { code: 'PA 14', description: 'Research Methods in Public Administration 1', units: 3, prerequisites: NONE },
      { code: 'PA 15', description: 'Local and Regional Governance', units: 3, prerequisites: NONE },
      { code: 'SC 4', description: 'Good Governance and Social Responsibility', units: 3, prerequisites: NONE },
      { code: 'LIE', description: 'Living in the IT Era', units: 3, prerequisites: NONE },
      { code: 'TECH', description: 'Technopreneurship', units: 3, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Fourth Year',
    semester: 'First Semester',
    subjects: [
      { code: 'PA 16', description: 'Public Accounting and Budgeting', units: 3, prerequisites: NONE },
      {
        code: 'PA 17',
        description: 'Research Methods in Public Administration 2',
        units: 3,
        prerequisites: 'PA 14',
      },
      {
        code: 'PA 18',
        description: 'Knowledge Management and ICT for Public Administration',
        units: 3,
        prerequisites: NONE,
      },
      {
        code: 'PA 19',
        description: 'Special Topics in Public Administration',
        units: 3,
        prerequisites: 'Permission of Dean',
      },
      { code: 'ELEC 2', description: 'Elective 2', units: 3, prerequisites: NONE },
      { code: 'ELEC 3', description: 'Elective 3', units: 3, prerequisites: NONE },
      { code: 'ELEC 4', description: 'Elective 4', units: 3, prerequisites: NONE },
    ],
  },
  {
    yearLevel: 'Fourth Year',
    semester: 'Second Semester',
    subjects: [
      {
        code: 'PA 20',
        description: 'Internship in Public Administration',
        units: 6,
        prerequisites: 'PA 1-19, ELEC 1-4',
      },
    ],
  },
]

export const CURRICULA: Record<Department, CurriculumTerm[]> = {
  BECED: BECED_CURRICULUM,
  BPA: BPA_CURRICULUM,
}

/** Falls back to the first term of the program so a record is never built without subjects. */
export function getCurriculumTerm(
  department: Department,
  yearLevel: string,
  semester = 'First Semester',
): CurriculumTerm {
  const curriculum = CURRICULA[department]
  return (
    curriculum.find((term) => term.yearLevel === yearLevel && term.semester === semester) ?? curriculum[0]
  )
}
