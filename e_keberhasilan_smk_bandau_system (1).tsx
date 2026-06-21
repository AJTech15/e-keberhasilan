import React, { useState, useEffect, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  signInAnonymously, 
  signInWithCustomToken, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  getFirestore, 
  doc, 
  setDoc, 
  collection, 
  onSnapshot 
} from 'firebase/firestore';

function Icon({ name, className = "w-4 h-4" }) {
  switch (name) {
    case 'CheckCircle':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'AlertCircle':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      );
    case 'Sparkles':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      );
    case 'Save':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
        </svg>
      );
    case 'Send':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
        </svg>
      );
    case 'FileText':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    case 'Users':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      );
    case 'BarChart2':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case 'Settings':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'PenTool':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      );
    case 'Bell':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
      );
    case 'Upload':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
      );
    case 'Download':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
      );
    case 'Search':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      );
    case 'Trash2':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      );
    case 'PlusCircle':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'ChevronLeft':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      );
    case 'BookOpen':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      );
    case 'Activity':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      );
    case 'FileCheck':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case 'Award':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a3 3 0 10-6 0v2m6 0a3 3 0 116 0v2" />
          <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth={2} />
        </svg>
      );
    case 'Edit':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      );
    case 'Camera':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case 'Logout':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
      );
    case 'Printer':
      return (
        <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
        </svg>
      );
    default:
      return null;
  }
}

const getRating = (scoreVal) => {
  const score = parseFloat(scoreVal) || 0;
  if (score >= 90) return { text: "Sangat Cemerlang", color: "bg-emerald-100 text-emerald-800 border-emerald-300" };
  if (score >= 80) return { text: "Cemerlang", color: "bg-teal-100 text-teal-800 border-teal-300" };
  if (score >= 65) return { text: "Baik", color: "bg-blue-100 text-blue-800 border-blue-300" };
  if (score >= 50) return { text: "Sederhana", color: "bg-amber-100 text-amber-800 border-amber-300" };
  if (score >= 40) return { text: "Memuaskan", color: "bg-orange-100 text-orange-800 border-orange-300" };
  return { text: "Perlu Peningkatan", color: "bg-rose-100 text-rose-800 border-rose-300" };
};

const calculateScores = (item, type) => {
  const target = parseFloat(item.targetValue) || 0;
  if (target === 0) return 0;
  const achievement = type === "mid" ? (parseFloat(item.midAchievement) || 0) : (parseFloat(item.finalAchievement) || 0);
  const score = (achievement / target) * 100;
  return parseFloat(Math.min(150, Math.max(0, score)).toFixed(1));
};

const firebaseConfig = typeof __firebase_config !== 'undefined' 
  ? JSON.parse(__firebase_config) 
  : {
      apiKey: "",
      authDomain: "mock-smkbandau.firebaseapp.com",
      projectId: "mock-smkbandau",
      storageBucket: "mock-smkbandau.appspot.com",
      messagingSenderId: "12345",
      appId: "1:12345:web:12345"
    };

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'smk-bandau-keberhasilan';

const INITIAL_TEACHERS = [
  {
    id: "teacher-001",
    fullName: "ALLYZABETH JELSON",
    icNumber: "000501-12-0626",
    position: "Guru Akademik Biasa",
    grade: "DG41",
    department: "Sains & Matematik",
    school: "SMK BANDAU",
    year: "2026",
    email: "allyzabeth@smkbandau.edu.my",
    pp1Id: "mentor-001",
    pp1Name: "HAJI ABDUL GHANI (PK Pentadbiran)",
    pp2Id: "mentor-002",
    pp2Name: "PUAN ROSALIND TOH (Pengetua)",
    avatar: "",
    status: "Draft"
  }
];

const INITIAL_GRID_TARGETS = [
  {
    id: "gt-1",
    teacherId: "teacher-001",
    category: "Kurikulum",
    section: "kurikulum_peperiksaan",
    kelas: "2 Stanford",
    subjek: "Asas Sains Komputer",
    studentCount: 17,
    sasaranGred: "A",
    targetValue: 5,
    midAchievement: 4,
    finalAchievement: 6,
    midScore: 80,
    finalScore: 120,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan sekurang-kurangnya 5 daripada 17 murid kelas 2 Stanford memperoleh gred A subjek Asas Sains Komputer dalam peperiksaan.",
    evidenceFiles: [
      { name: "Kajian_Tindakan.pdf", size: "1.4 MB", uploadedAt: "2026-06-15" }
    ]
  },
  {
    id: "gt-2",
    teacherId: "teacher-001",
    category: "Kurikulum",
    section: "kurikulum_peperiksaan",
    kelas: "1 Stanford",
    subjek: "Matematik",
    studentCount: 29,
    sasaranGred: "A",
    targetValue: 1,
    midAchievement: 1,
    finalAchievement: 1,
    midScore: 100,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan sekurang-kurangnya 1 daripada 29 murid kelas 1 Stanford memperoleh gred A subjek Matematik dalam peperiksaan.",
    evidenceFiles: []
  },
  {
    id: "gt-3",
    teacherId: "teacher-001",
    category: "PBD",
    section: "kurikulum_pbd",
    kelas: "2 Stanford",
    subjek: "Asas Sains Komputer",
    studentCount: 17,
    sasaranGred: "TP6",
    targetValue: 5,
    midAchievement: 4,
    finalAchievement: 5,
    midScore: 80,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan sekurang-kurangnya 5 daripada 17 murid kelas 2 Stanford memperoleh TP6 subjek Asas Sains Komputer dalam PBD.",
    evidenceFiles: []
  },
  {
    id: "gt-4",
    teacherId: "teacher-001",
    category: "PBD",
    section: "kurikulum_pbd",
    kelas: "1 Stanford",
    subjek: "Matematik",
    studentCount: 29,
    sasaranGred: "TP5",
    targetValue: 3,
    midAchievement: 2,
    finalAchievement: 3,
    midScore: 66.7,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan sekurang-kurangnya 3 daripada 29 murid kelas 1 Stanford memperoleh TP5 subjek Matematik dalam PBD.",
    evidenceFiles: []
  },
  {
    id: "gt-5",
    teacherId: "teacher-001",
    category: "Inovasi",
    section: "kurikulum_inovasi",
    kelas: "Sekolah",
    subjek: "Modul Ujian / Peperiksaan",
    studentCount: 1,
    sasaranGred: "Modul",
    targetValue: 1,
    midAchievement: 1,
    finalAchievement: 1,
    midScore: 100,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Menghasilkan sekurang-kurangnya 1 Modul Ujian / Peperiksaan subjek Matematik di peringkat Sekolah.",
    extraFields: { peringkat: "Sekolah", inovasiBidang: "Matematik" },
    evidenceFiles: []
  },
  {
    id: "gt-6",
    teacherId: "teacher-001",
    category: "PdPC",
    section: "kurikulum_pdpc",
    kelas: "Sekolah",
    subjek: "Skor Pencerapan PdPC",
    studentCount: 1,
    sasaranGred: "Skor %",
    targetValue: 85,
    midAchievement: 88,
    finalAchievement: 92,
    midScore: 103.5,
    finalScore: 108.2,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan markah Pencerapan PdPC sekurang-kurangnya 85% dalam pencerapan pertama dan pencerapan kedua.",
    evidenceFiles: []
  },
  {
    id: "gt-7",
    teacherId: "teacher-001",
    category: "HEM",
    section: "hem",
    kelas: "Sistem",
    subjek: "Borang Amaran",
    studentCount: 1,
    sasaranGred: "Sistem",
    targetValue: 4,
    midAchievement: 4,
    finalAchievement: 4,
    midScore: 100,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan tugas sebagai Guru Kelas untuk menyediakan analisis pengeluaran surat amaran sekurang-kurangnya sebanyak 4 dalam sistem IDM setahun.",
    extraFields: { tugasKhas: "Guru Kelas", dataTugasan: "menyediakan analisis pengeluaran surat amaran", keyinDi: "dalam sistem IDM" },
    evidenceFiles: []
  },
  {
    id: "gt-8",
    teacherId: "teacher-001",
    category: "Kokurikulum",
    section: "koko",
    kelas: "Persatuan",
    subjek: "SBM",
    studentCount: 30,
    sasaranGred: "Daerah",
    targetValue: 10,
    midAchievement: 9,
    finalAchievement: 10,
    midScore: 90,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan penyertaan sekurang-kurangnya 10 daripada 30 orang ahli kelab/persatuan SBM dalam program/pertandingan peringkat Daerah.",
    extraFields: { bilAhli: 30, peringkat: "Daerah" },
    evidenceFiles: []
  },
  {
    id: "gt-9",
    teacherId: "teacher-001",
    category: "Sumbangan Luar",
    section: "sumbangan",
    kelas: "Daerah",
    subjek: "Aktiviti Kebudayaan",
    studentCount: 1,
    sasaranGred: "Daerah",
    targetValue: 1,
    midAchievement: 1,
    finalAchievement: 1,
    midScore: 100,
    finalScore: 100,
    statusSasaran: "Kekal",
    catatan: "",
    description: "Memastikan dapat menjadi AJK Aktiviti Kebudayaan sekurang-kurangnya 1 kali di peringkat daerah.",
    extraFields: { tugas: "menjadi AJK", peringkat: "daerah", aktiviti: "Aktiviti Kebudayaan" },
    evidenceFiles: []
  }
];

export default function App() {
  const [user, setUser] = useState(null);
  const [dbLoading, setDbLoading] = useState(true);
  const [activeRole, setActiveRole] = useState("Teacher"); // Teacher, PP1, PP2, Admin
  const [currentTab, setCurrentTab] = useState("dashboard"); // dashboard, targets, pbppp, signature, telemetry
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [loginEmail, setLoginEmail] = useState("allyzabeth@smkbandau.edu.my");
  const [loginPassword, setLoginPassword] = useState("smkbandau");
  const [forgotModal, setForgotModal] = useState(false);

  const [teachers, setTeachers] = useState(INITIAL_TEACHERS);
  const [selectedTeacher, setSelectedTeacher] = useState(INITIAL_TEACHERS[0]);
  const [targets, setTargets] = useState(INITIAL_GRID_TARGETS);
  
  const [pp1Comment, setPp1Comment] = useState("");
  const [pp2Comment, setPp2Comment] = useState("");

  const [departments, setDepartments] = useState(["Sains & Matematik", "Bahasa", "Kemanusiaan", "Teknik & Vokasional"]);
  const [mentors, setMentors] = useState([
    { id: "mentor-001", name: "HAJI ABDUL GHANI (PK Pentadbiran)" },
    { id: "mentor-002", name: "PUAN ROSALIND TOH (Pengetua)" },
    { id: "mentor-003", name: "ENCIK JUDE SOUZIN (PK Kokurikulum)" }
  ]);

  // Admin Custom Dropdown Data
  const [adminClasses, setAdminClasses] = useState(["1 Stanford", "2 Stanford", "3 Stanford", "5 Harvard"]);
  const [adminSubjects, setAdminSubjects] = useState(["Asas Sains Komputer", "Matematik", "Sains", "Reka Cipta"]);
  const [adminInovasiTypes, setAdminInovasiTypes] = useState(["Modul Ujian / Peperiksaan", "Kajian Tindakan", "Inovasi Digital"]);
  const [adminHemTasks, setAdminHemTasks] = useState(["Guru Kelas", "Penyelaras SPBT", "Ketua Guru Disiplin", "AJK Kebajikan"]);
  const [adminKokoUnits, setAdminKokoUnits] = useState(["SBM", "Kadet Polis", "Persatuan Bahasa Melayu", "Kelab Robotik"]);
  const [adminLevels, setAdminLevels] = useState(["Sekolah", "Daerah", "Negeri", "Kebangsaan"]);
  const [adminContributions, setAdminContributions] = useState(["menjadi AJK", "Penceramah Utama", "Fasilitator", "Pengadil"]);

  // Temporary inputs for Admin Options addition
  const [adminAddText, setAdminAddText] = useState("");
  const [adminAddCategory, setAdminAddCategory] = useState("classes"); 

  const [signatures, setSignatures] = useState({
    teacher: "", pp1: "", pp2: "",
    teacherDate: "", pp1Date: "", pp2Date: ""
  });
  
  const [teleMessages, setTeleMessages] = useState([
    { id: 1, timestamp: "2026-06-21 09:00 AM", text: "📢 Bot Notification: e-Keberhasilan system is online for session 2026!" }
  ]);

  const [reviewingTeacher, setReviewingTeacher] = useState(null);
  const [tempReviewComment, setTempReviewComment] = useState("");

  const [isSignOpen, setIsSignOpen] = useState(false);
  const [signRole, setSignRole] = useState("teacher");
  const [toast, setToast] = useState(null);
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  const [editName, setEditName] = useState("");
  const [editIC, setEditIC] = useState("");
  const [editPosition, setEditPosition] = useState("");
  const [editGrade, setEditGrade] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editDept, setEditDept] = useState("");
  const [editPP1, setEditPP1] = useState("");
  const [editPP2, setEditPP2] = useState("");

  const [newDeptInput, setNewDeptInput] = useState("");
  const [newMentorInput, setNewMentorInput] = useState("");

  const [evidenceTarget, setEvidenceTarget] = useState(null);
  const [evidenceModalOpen, setEvidenceModalOpen] = useState(false);

  const [evalTarget, setEvalTarget] = useState(null);
  const [evalModalOpen, setEvalModalOpen] = useState(false);
  const [evalType, setEvalType] = useState("mid");
  const [evalTempCount, setEvalTempCount] = useState(0);

  const [pdfPreviewTeacher, setPdfPreviewTeacher] = useState(null);
  const [isPdfPreviewOpen, setIsPdfPreviewOpen] = useState(false);

  const canvasRef = useRef(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // PBPPP Screen Specific State
  const [pbpppPhase, setPbpppPhase] = useState("pertama"); // pertama, kedua

  const triggerToast = (message, type = "success") => {
    setToast({ text: message, type });
    setTimeout(() => setToast(null), 4000);
  };

  useEffect(() => {
    if (activeRole === "Teacher") {
      const match = teachers.find(t => t.id === "teacher-001") || teachers[0];
      setSelectedTeacher(match);
      setReviewingTeacher(null);
    } else if (activeRole === "PP1") {
      setReviewingTeacher(null);
    } else if (activeRole === "PP2") {
      setReviewingTeacher(null);
    }
  }, [activeRole]);

  const handleLogin = (e) => {
    e.preventDefault();
    const emailLower = loginEmail.toLowerCase();
    
    if (emailLower === "admin@smkbandau.edu.my" && loginPassword === "smkbandau") {
      setIsLoggedIn(true);
      setActiveRole("Admin");
      triggerToast("Log masuk Web-Developer (Admin) Berjaya!", "success");
      return;
    }

    if (emailLower === "pengetua@smkbandau.edu.my" && loginPassword === "smkbandau") {
      setIsLoggedIn(true);
      setActiveRole("PP2");
      triggerToast("Selamat Datang, Pengetua / PP2!", "success");
      return;
    }

    if (emailLower === "pk1@smkbandau.edu.my" && loginPassword === "smkbandau") {
      setIsLoggedIn(true);
      setActiveRole("PP1");
      triggerToast("Selamat Datang, Penolong Kanan 1 / PP1!", "success");
      return;
    }

    const matched = teachers.find(t => t.email.toLowerCase() === emailLower);
    if (matched && loginPassword === "smkbandau") {
      setSelectedTeacher(matched);
      setIsLoggedIn(true);
      setActiveRole("Teacher");
      triggerToast(`Selamat datang, ${matched.fullName}!`, "success");
    } else {
      triggerToast("Akses Ditolak. Katalaluan standard: smkbandau", "error");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    triggerToast("Anda telah berjaya log keluar.", "info");
  };

  const compileDescription = (item) => {
    let result = "";
    if (item.section === "kurikulum_peperiksaan") {
      result = `Memastikan sekurang-kurangnya ${item.targetValue} daripada ${item.studentCount} murid kelas ${item.kelas} memperoleh gred ${item.sasaranGred} subjek ${item.subjek} dalam peperiksaan.`;
    } else if (item.section === "kurikulum_pbd") {
      result = `Memastikan sekurang-kurangnya ${item.targetValue} daripada ${item.studentCount} murid kelas ${item.kelas} memperoleh ${item.sasaranGred} subjek ${item.subjek} dalam PBD.`;
    } else if (item.section === "kurikulum_inovasi") {
      const peringkat = item.extraFields?.peringkat || "Sekolah";
      const inovasiBidang = item.extraFields?.inovasiBidang || "Matematik";
      result = `Menghasilkan sekurang-kurangnya 1 ${item.subjek} / Rujukan PdP subjek ${inovasiBidang} di peringkat ${peringkat}.`;
    } else if (item.section === "kurikulum_pdpc") {
      result = `Memastikan markah Pencerapan PdPC sekurang-kurangnya ${item.targetValue}% dalam pencerapan pertama dan pencerapan kedua.`;
    } else if (item.section === "hem") {
      const tugasKhas = item.extraFields?.tugasKhas || "Guru Kelas";
      const dataTugasan = item.extraFields?.dataTugasan || "mengurus rekod";
      const keyinDi = item.extraFields?.keyinDi || "sistem";
      result = `Memastikan tugas sebagai ${tugasKhas} untuk ${dataTugasan} sekurang-kurangnya sebanyak ${item.targetValue} dalam sistem ${keyinDi} setahun.`;
    } else if (item.section === "koko") {
      const bilAhli = item.extraFields?.bilAhli || 30;
      const peringkat = item.extraFields?.peringkat || "Daerah";
      result = `Memastikan penyertaan sekurang-kurangnya ${item.targetValue} daripada ${bilAhli} orang ahli kelab/persatuan ${item.subjek} dalam program/pertandingan peringkat ${peringkat}.`;
    } else if (item.section === "sumbangan") {
      const tugas = item.extraFields?.tugas || "menjadi AJK";
      const peringkat = item.extraFields?.peringkat || "daerah";
      const aktiviti = item.extraFields?.aktiviti || "Aktiviti Kebudayaan";
      result = `Memastikan dapat menjadi ${tugas} ${aktiviti} sekurang-kurangnya ${item.targetValue} kali di peringkat ${peringkat}.`;
    }
    return result;
  };

  const handleGridCellUpdate = (id, field, value, subField = null) => {
    const updated = targets.map(t => {
      if (t.id === id) {
        let updatedItem = { ...t };
        if (subField) {
          updatedItem.extraFields = {
            ...updatedItem.extraFields,
            [subField]: value
          };
        } else {
          updatedItem[field] = value;
        }

        // Recalculate statements and scores
        updatedItem.description = compileDescription(updatedItem);
        updatedItem.midScore = calculateScores(updatedItem, "mid");
        updatedItem.finalScore = calculateScores(updatedItem, "final");
        return updatedItem;
      }
      return t;
    });
    setTargets(updated);
    saveStateToCloud(updated, null, null, null, null, null);
  };

  const openEditProfile = () => {
    setEditName(selectedTeacher.fullName);
    setEditIC(selectedTeacher.icNumber);
    setEditPosition(selectedTeacher.position);
    setEditGrade(selectedTeacher.grade);
    setEditEmail(selectedTeacher.email);
    setEditDept(selectedTeacher.department);
    setEditPP1(selectedTeacher.pp1Name);
    setEditPP2(selectedTeacher.pp2Name);
    setIsEditProfileOpen(true);
  };

  const saveProfileChanges = (e) => {
    e.preventDefault();
    const updated = {
      ...selectedTeacher,
      fullName: editName,
      icNumber: editIC,
      position: editPosition,
      grade: editGrade,
      email: editEmail,
      department: editDept,
      pp1Name: editPP1,
      pp2Name: editPP2
    };
    setSelectedTeacher(updated);
    setTeachers(prev => prev.map(t => t.id === updated.id ? updated : t));
    setIsEditProfileOpen(false);
    triggerToast("Profil berjaya dikemaskini!", "success");
    saveStateToCloud(null, null, null, null, null, null);
  };

  const handleAddDept = (e) => {
    e.preventDefault();
    if (!newDeptInput.trim()) return;
    setDepartments(prev => [...prev, newDeptInput.trim()]);
    setNewDeptInput("");
    triggerToast("Jabatan baru ditambah!", "success");
  };

  const handleAddMentor = (e) => {
    e.preventDefault();
    if (!newMentorInput.trim()) return;
    const newMentor = {
      id: `mentor-${Date.now()}`,
      name: newMentorInput.trim()
    };
    setMentors(prev => [...prev, newMentor]);
    setNewMentorInput("");
    triggerToast("Mentor baru ditambah!", "success");
  };

  const handleAddAdminCustomData = (e) => {
    e.preventDefault();
    if (!adminAddText.trim()) return;
    const val = adminAddText.trim();
    if (adminAddCategory === "classes") setAdminClasses(p => [...p, val]);
    else if (adminAddCategory === "subjects") setAdminSubjects(p => [...p, val]);
    else if (adminAddCategory === "inovasi") setAdminInovasiTypes(p => [...p, val]);
    else if (adminAddCategory === "hem") setAdminHemTasks(p => [...p, val]);
    else if (adminAddCategory === "koko") setAdminKokoUnits(p => [...p, val]);
    else if (adminAddCategory === "levels") setAdminLevels(p => [...p, val]);
    else if (adminAddCategory === "contributions") setAdminContributions(p => [...p, val]);

    setAdminAddText("");
    triggerToast(`Data baru berhasil ditambahkan!`, "success");
    saveStateToCloud(null, null, null, null, null, null);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result;
        const updated = { ...selectedTeacher, avatar: base64String };
        setSelectedTeacher(updated);
        setTeachers(prev => prev.map(t => t.id === updated.id ? updated : t));
        triggerToast("Gambar profil berjaya dikemas kini!", "success");
        saveStateToCloud(null, null, null, null, null, null);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    const initAppAuth = async () => {
      try {
        setDbLoading(true);
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Operating in offline simulation mode.", err);
      } finally {
        setDbLoading(false);
      }
    };

    initAppAuth();

    const unsubscribe = onAuthStateChanged(auth, (authUser) => {
      if (authUser) setUser(authUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const stateDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'keberhasilanState', 'globalState');
    
    const unsubscribe = onSnapshot(stateDocRef, (docSnap) => {
      if (docSnap.exists()) {
        const cloudData = docSnap.data();
        if (cloudData.targets) setTargets(cloudData.targets);
        if (cloudData.teachers) setTeachers(cloudData.teachers);
        if (cloudData.signatures) setSignatures(cloudData.signatures);
        if (cloudData.pp1Comment) setPp1Comment(cloudData.pp1Comment);
        if (cloudData.pp2Comment) setPp2Comment(cloudData.pp2Comment);
        if (cloudData.teleMessages) setTeleMessages(cloudData.teleMessages);
        if (cloudData.departments) setDepartments(cloudData.departments);
        if (cloudData.mentors) setMentors(cloudData.mentors);
        
        // Custom dropdowns
        if (cloudData.adminClasses) setAdminClasses(cloudData.adminClasses);
        if (cloudData.adminSubjects) setAdminSubjects(cloudData.adminSubjects);
        if (cloudData.adminInovasiTypes) setAdminInovasiTypes(cloudData.adminInovasiTypes);
        if (cloudData.adminHemTasks) setAdminHemTasks(cloudData.adminHemTasks);
        if (cloudData.adminKokoUnits) setAdminKokoUnits(cloudData.adminKokoUnits);
        if (cloudData.adminLevels) setAdminLevels(cloudData.adminLevels);
        if (cloudData.adminContributions) setAdminContributions(cloudData.adminContributions);
      } else {
        setDoc(stateDocRef, {
          targets: INITIAL_GRID_TARGETS,
          teachers: INITIAL_TEACHERS,
          signatures: {
            teacher: "", pp1: "", pp2: "",
            teacherDate: "", pp1Date: "", pp2Date: ""
          },
          pp1Comment: "", pp2Comment: "",
          departments: ["Sains & Matematik", "Bahasa", "Kemanusiaan", "Teknik & Vokasional"],
          mentors: [
            { id: "mentor-001", name: "HAJI ABDUL GHANI (PK Pentadbiran)" },
            { id: "mentor-002", name: "PUAN ROSALIND TOH (Pengetua)" },
            { id: "mentor-003", name: "ENCIK JUDE SOUZIN (PK Kokurikulum)" }
          ],
          adminClasses: ["1 Stanford", "2 Stanford", "3 Stanford", "5 Harvard"],
          adminSubjects: ["Asas Sains Komputer", "Matematik", "Sains", "Reka Cipta"],
          adminInovasiTypes: ["Modul Ujian / Peperiksaan", "Kajian Tindakan", "Inovasi Digital"],
          adminHemTasks: ["Guru Kelas", "Penyelaras SPBT", "Ketua Guru Disiplin", "AJK Kebajikan"],
          adminKokoUnits: ["SBM", "Kadet Polis", "Persatuan Bahasa Melayu", "Kelab Robotik"],
          adminLevels: ["Sekolah", "Daerah", "Negeri", "Kebangsaan"],
          adminContributions: ["menjadi AJK", "Penceramah Utama", "Fasilitator", "Pengadil"],
          teleMessages: [
            { id: 1, timestamp: "2026-06-21 09:00 AM", text: "📢 Bot Notification: Cloud Environment initialized for e-Keberhasilan!" }
          ]
        }).catch(err => console.error(err));
      }
    }, (error) => {
      console.warn("Firestore restricted. Offline simulation enabled.", error);
    });

    return () => unsubscribe();
  }, [user]);

  const saveStateToCloud = async (updatedTargets, updatedTeachers, updatedSigs, updatedPP1Comment, updatedPP2Comment, updatedMsgs) => {
    const stateDocRef = doc(db, 'artifacts', appId, 'public', 'data', 'keberhasilanState', 'globalState');
    const newState = {
      targets: updatedTargets || targets,
      teachers: updatedTeachers || teachers,
      signatures: updatedSigs || signatures,
      pp1Comment: updatedPP1Comment !== undefined ? updatedPP1Comment : pp1Comment,
      pp2Comment: updatedPP2Comment !== undefined ? updatedPP2Comment : pp2Comment,
      departments: departments,
      mentors: mentors,
      adminClasses: adminClasses,
      adminSubjects: adminSubjects,
      adminInovasiTypes: adminInovasiTypes,
      adminHemTasks: adminHemTasks,
      adminKokoUnits: adminKokoUnits,
      adminLevels: adminLevels,
      adminContributions: adminContributions,
      teleMessages: updatedMsgs || teleMessages
    };

    try {
      await setDoc(stateDocRef, newState);
    } catch (err) {
      console.warn("Cloud save offline.", err);
    }
  };

  const handleTeacherSubmitToPP1 = () => {
    const teacherTargets = targets.filter(t => t.teacherId === selectedTeacher.id);
    if (teacherTargets.length === 0) {
      triggerToast("Sila lengkapkan Sasaran Keberhasilan sebelum menghantar.", "error");
      return;
    }

    const updatedTeachers = teachers.map(t => {
      if (t.id === selectedTeacher.id) {
        return { ...t, status: "Submitted (Pending PP1)" };
      }
      return t;
    });

    const currentTeacherUpdated = updatedTeachers.find(t => t.id === selectedTeacher.id);
    setSelectedTeacher(currentTeacherUpdated);
    setTeachers(updatedTeachers);

    const msg = `Cikgu ${selectedTeacher.fullName} telah menghantar Sasaran Keberhasilan 2026 untuk semakan PP1.`;
    const updatedMsgs = [
      { id: Date.now(), timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19), text: `📱 TELEGRAM: ${msg}` },
      ...teleMessages
    ];
    setTeleMessages(updatedMsgs);
    triggerToast("Keberhasilan dihantar kepada PP1!", "success");
    saveStateToCloud(null, updatedTeachers, null, null, null, updatedMsgs);
  };

  const handleReviewAction = (teacherId, isApprove) => {
    const updatedTeachers = teachers.map(t => {
      if (t.id === teacherId) {
        const nextStatus = isApprove
          ? (activeRole === "PP1" ? "Approved by PP1 (Pending PP2)" : "Completed & Signed")
          : "Returned";
        return { ...t, status: nextStatus };
      }
      return t;
    });

    setTeachers(updatedTeachers);
    
    const targetTeacher = teachers.find(t => t.id === teacherId);
    const msg = isApprove
      ? `PP1/PP2 telah meluluskan Sasaran Keberhasilan Cikgu ${targetTeacher.fullName}.`
      : `Sasaran Keberhasilan Cikgu ${targetTeacher.fullName} dikembalikan ke Draf untuk pindaan.`;

    const updatedMsgs = [
      { id: Date.now(), timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19), text: `📱 TELEGRAM: ${msg}` },
      ...teleMessages
    ];
    setTeleMessages(updatedMsgs);
    
    if (activeRole === "PP1" && isApprove) {
      setPp1Comment(tempReviewComment);
    } else if (activeRole === "PP2" && isApprove) {
      setPp2Comment(tempReviewComment);
    }

    setReviewingTeacher(null);
    setTempReviewComment("");
    triggerToast(isApprove ? "Ulasan berjaya diluluskan!" : "Borang dikembalikan ke draf.", "info");
    saveStateToCloud(null, updatedTeachers, null, activeRole === "PP1" ? tempReviewComment : undefined, activeRole === "PP2" ? tempReviewComment : undefined, updatedMsgs);
  };

  const startDrawing = (e) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(x, y);
    setIsDrawing(true);
  };

  const draw = (e) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches[0].clientX) - rect.left;
    const y = (e.clientY || e.touches[0].clientY) - rect.top;
    
    ctx.lineTo(x, y);
    ctx.stroke();
    if (e.touches) e.preventDefault();
  };

  const stopDrawing = () => setIsDrawing(false);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  };

  const saveSignature = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dataUrl = canvas.toDataURL();
    const today = new Date().toLocaleDateString('ms-MY', { year: 'numeric', month: 'long', day: 'numeric' });
    
    const updatedSigs = {
      ...signatures,
      [`${signRole}`]: dataUrl,
      [`${signRole}Date`]: today
    };

    setSignatures(updatedSigs);
    setIsSignOpen(false);
    triggerToast(`Tandatangan Digital ${signRole.toUpperCase()} berjaya direkodkan!`, "success");
    saveStateToCloud(null, null, updatedSigs, null, null, null);
  };

  const handleOpenEvidenceUpload = (target) => {
    setEvidenceTarget(target);
    setEvidenceModalOpen(true);
  };

  const handleSimulateAddEvidence = (e) => {
    const file = e.target.files[0];
    if (file && evidenceTarget) {
      const newFileObj = {
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        uploadedAt: new Date().toISOString().split('T')[0]
      };

      const updated = targets.map(t => {
        if (t.id === evidenceTarget.id) {
          return {
            ...t,
            evidenceFiles: [...(t.evidenceFiles || []), newFileObj]
          };
        }
        return t;
      });

      setTargets(updated);
      setEvidenceTarget(updated.find(t => t.id === evidenceTarget.id));
      triggerToast(`Bahan bukti "${file.name}" berjaya dimuat naik!`, "success");
      saveStateToCloud(updated, null, null, null, null, null);
    }
  };

  const handleDeleteEvidence = (fileName) => {
    if (!evidenceTarget) return;
    const updatedFiles = (evidenceTarget.evidenceFiles || []).filter(f => f.name !== fileName);
    
    const updated = targets.map(t => {
      if (t.id === evidenceTarget.id) {
        return { ...t, evidenceFiles: updatedFiles };
      }
      return t;
    });

    setTargets(updated);
    setEvidenceTarget(updated.find(t => t.id === evidenceTarget.id));
    triggerToast("Bahan bukti dipadam.", "info");
    saveStateToCloud(updated, null, null, null, null, null);
  };

  const handleOpenEvalScreen = (target, type) => {
    setEvalTarget(target);
    setEvalType(type);
    setEvalTempCount(type === "mid" ? (target.midAchievement || 0) : (target.finalAchievement || 0));
    setEvalModalOpen(true);
  };

  const handleSaveEvalCount = () => {
    if (!evalTarget) return;
    const updated = targets.map(t => {
      if (t.id === evalTarget.id) {
        const updatedItem = {
          ...t,
          [evalType === "mid" ? "midAchievement" : "finalAchievement"]: evalTempCount
        };
        updatedItem.midScore = calculateScores(updatedItem, "mid");
        updatedItem.finalScore = calculateScores(updatedItem, "final");
        return updatedItem;
      }
      return t;
    });

    setTargets(updated);
    setEvalModalOpen(false);
    triggerToast(`Pencapaian dikemaskini!`, "success");
    saveStateToCloud(updated, null, null, null, null, null);
  };

  const activeTeacherTargets = targets.filter(t => t.teacherId === selectedTeacher.id);
  const totalMidScore = activeTeacherTargets.reduce((sum, item) => sum + (item.midScore || 0), 0);
  const totalFinalScore = activeTeacherTargets.reduce((sum, item) => sum + (item.finalScore || 0), 0);
  const avgMidScore = activeTeacherTargets.length > 0 ? (totalMidScore / activeTeacherTargets.length).toFixed(2) : "0.00";
  const avgFinalScore = activeTeacherTargets.length > 0 ? (totalFinalScore / activeTeacherTargets.length).toFixed(2) : "0.00";

  const handleOpenPdfPreview = (teacher) => {
    setPdfPreviewTeacher(teacher);
    setIsPdfPreviewOpen(true);
  };

  const getCategorizedPBPPPTargets = () => {
    const result = {
      kurikulum: [],
      hem: [],
      kokurikulum: [],
      sumbangan: []
    };

    activeTeacherTargets.forEach((t) => {
      const cat = t.category.toLowerCase();
      if (cat.includes("kurikulum") || cat.includes("pbd") || cat.includes("inovasi") || cat.includes("pdpc")) {
        result.kurikulum.push(t);
      } else if (cat.includes("hem")) {
        result.hem.push(t);
      } else if (cat.includes("koko")) {
        result.kokurikulum.push(t);
      } else {
        result.sumbangan.push(t);
      }
    });

    return result;
  };

  const categorized = getCategorizedPBPPPTargets();
  const pbpppRows = [
    ...categorized.kurikulum.map(x => ({ ...x, displayCat: "KURIKULUM" })),
    ...categorized.hem.map(x => ({ ...x, displayCat: "BIDANG HEM" })),
    ...categorized.kokurikulum.map(x => ({ ...x, displayCat: "BIDANG KO-KURIKULUM" })),
    ...categorized.sumbangan.map(x => ({ ...x, displayCat: "SUMBANGAN PROFESIONAL / LATIHAN PROFESIONAL" }))
  ];

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4 selection:bg-teal-500 selection:text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-teal-600/20 rounded-full blur-3xl -z-10"></div>

        <div className="bg-white/95 backdrop-blur-md rounded-2xl border border-slate-200/50 p-8 max-w-md w-full shadow-2xl space-y-6">
          <div className="text-center space-y-3">
            <h1 className="text-xl font-black text-slate-800 tracking-tight uppercase">e-Keberhasilan SMK Bandau</h1>
            
            {/* SCHOOL LOGO BLOCK */}
            <div className="mx-auto w-24 h-24 bg-gradient-to-tr from-teal-500 to-indigo-600 rounded-2xl p-2 shadow-md flex items-center justify-center text-white relative">
              <svg viewBox="0 0 100 100" className="w-16 h-16" fill="currentColor">
                <rect x="25" y="15" width="50" height="70" rx="6" fill="none" stroke="currentColor" strokeWidth="4" />
                <path d="M50 15 L80 40 L50 85 L20 40 Z" fill="currentColor" opacity="0.15" />
                <path d="M30 45 Q50 20 70 45" fill="none" stroke="currentColor" strokeWidth="4" />
                <circle cx="50" cy="55" r="10" fill="currentColor" />
                <line x1="50" y1="15" x2="50" y2="85" stroke="currentColor" strokeWidth="3" />
              </svg>
              <span className="absolute -bottom-1 -right-1 bg-amber-500 text-[9px] font-bold px-1.5 py-0.5 rounded text-white shadow-sm">2026</span>
            </div>
            <p className="text-xs text-slate-500 font-medium">Sistem Penilaian &amp; Penetapan Sasaran Kerja Bersepadu</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">E-mel / ID Kakitangan</label>
              <input 
                type="text" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-teal-500 focus:bg-white focus:outline-none transition"
                placeholder="allyzabeth@smkbandau.edu.my"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Kata Laluan</label>
              <input 
                type="password" 
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-sm focus:ring-2 focus:ring-teal-500 focus:bg-white focus:outline-none transition"
                placeholder="••••••••"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
              />
            </div>

            <button 
              type="submit"
              className="w-full bg-gradient-to-r from-teal-500 to-indigo-600 hover:from-teal-600 hover:to-indigo-700 text-white font-bold py-3 px-4 rounded-xl text-sm transition shadow-lg active:scale-95"
            >
              LOG MASUK
            </button>
          </form>

          <div className="text-center">
            <button onClick={() => setForgotModal(true)} className="text-xs text-teal-600 hover:text-teal-700 font-semibold">
              Lupa Kata Laluan?
            </button>
          </div>

          {/* SIMULATED CREDENTIAL HELPER */}
          <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-[11px] text-slate-600 space-y-1.5">
            <p className="font-bold text-slate-800 uppercase tracking-wider">Akaun Simulasi Berdaftar:</p>
            <div className="grid grid-cols-1 gap-1 text-[10px]">
              <p>• <strong>Guru:</strong> <code className="bg-slate-200 px-1 rounded text-rose-600">allyzabeth@smkbandau.edu.my</code></p>
              <p>• <strong>PK1 (PP1):</strong> <code className="bg-slate-200 px-1 rounded text-rose-600">pk1@smkbandau.edu.my</code></p>
              <p>• <strong>Pengetua (PP2):</strong> <code className="bg-slate-200 px-1 rounded text-rose-600">pengetua@smkbandau.edu.my</code></p>
              <p>• <strong>Developer (Admin):</strong> <code className="bg-slate-200 px-1 rounded text-rose-600">admin@smkbandau.edu.my</code></p>
            </div>
            <p className="text-[9px] text-slate-400 italic pt-1 border-t">Kata laluan semua akaun: <code className="bg-slate-200 px-1 font-bold text-slate-600">smkbandau</code></p>
          </div>
        </div>

        {forgotModal && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-slate-100 space-y-4 text-center">
              <Icon name="AlertCircle" className="w-12 h-12 text-teal-600 mx-auto" />
              <h3 className="text-sm font-bold text-slate-800 uppercase">Tetapan Semula Kata Laluan</h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Sila hubungi unit ICT SMK Bandau di pejabat pentadbiran untuk penetapan semula akaun atau hubungi penyelaras e-Keberhasilan.
              </p>
              <button onClick={() => setForgotModal(false)} className="w-full bg-slate-900 text-white font-bold py-2 rounded-xl text-xs">
                Tutup
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-900 flex flex-col selection:bg-teal-500 selection:text-white">
      
      {/* PERSISTENT SIMULATOR BAR */}
      <div className="bg-slate-950 text-slate-300 px-4 py-2.5 flex flex-wrap justify-between items-center text-xs border-b border-slate-800 gap-3">
        <div className="flex items-center gap-2">
          <span className="inline-flex h-2 w-2 rounded-full bg-teal-500 animate-pulse"></span>
          <span className="font-semibold text-slate-200">Panel Simulasi SMK Bandau (Tahun Penilaian: 2026)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-slate-400">Pilih Identiti Ujian:</span>
          <div className="inline-flex rounded-md shadow-sm">
            <button 
              onClick={() => { setActiveRole("Teacher"); setCurrentTab("dashboard"); setReviewingTeacher(null); }} 
              className={`px-3 py-1 text-xs font-medium rounded-l-md transition ${activeRole === "Teacher" ? "bg-teal-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}
            >
              Cikgu (Allyzabeth)
            </button>
            <button 
              onClick={() => { setActiveRole("PP1"); setCurrentTab("dashboard"); setReviewingTeacher(null); }} 
              className={`px-3 py-1 text-xs font-medium transition ${activeRole === "PP1" ? "bg-amber-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}
            >
              PP1 (PK Pentadbiran)
            </button>
            <button 
              onClick={() => { setActiveRole("PP2"); setCurrentTab("dashboard"); setReviewingTeacher(null); }} 
              className={`px-3 py-1 text-xs font-medium transition ${activeRole === "PP2" ? "bg-indigo-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}
            >
              PP2 (Pengetua)
            </button>
            <button 
              onClick={() => { setActiveRole("Admin"); setCurrentTab("dashboard"); setReviewingTeacher(null); }} 
              className={`px-3 py-1 text-xs font-medium rounded-r-md transition ${activeRole === "Admin" ? "bg-rose-600 text-white" : "bg-slate-800 text-slate-300 hover:bg-slate-700"}`}
            >
              Admin Sekolah
            </button>
          </div>
        </div>
      </div>

      {/* HEADER SECTION */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 py-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl text-white shadow-md">
              <svg viewBox="0 0 100 100" className="w-10 h-10" fill="currentColor">
                <rect x="15" y="15" width="70" height="70" rx="10" fill="#10b981" />
                <path d="M30 30 L70 70 M70 30 L30 70" stroke="white" strokeWidth="8" />
                <text x="50" y="55" fill="white" fontSize="24" fontWeight="bold" textAnchor="middle">X</text>
              </svg>
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
                PENETAPAN DAN PENILAIAN KEBERHASILAN <span className="text-xs bg-emerald-100 text-emerald-800 font-semibold px-2 py-0.5 rounded">SMK BANDAU</span>
              </h1>
              <p className="text-xs text-slate-500 mt-0.5">Sistem Pengurusan &amp; Penilaian Prestasi Kerja Bersepadu</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto self-stretch md:self-auto justify-end">
            <div className="bg-slate-150 px-3 py-1.5 rounded-lg text-right flex items-center gap-3">
              <div className="hidden sm:block">
                <span className="text-[10px] text-slate-500 block uppercase font-bold tracking-wider">Identiti Semasa</span>
                <span className="text-xs font-bold text-slate-800">
                  {activeRole === "Admin" ? "Web-Developer (Admin)" : (activeRole === "PP1" ? "HAJI ABDUL GHANI (PP1)" : (activeRole === "PP2" ? "PUAN ROSALIND TOH (PP2)" : selectedTeacher.fullName))}
                </span>
              </div>
              
              {activeRole === "Teacher" && (
                <button 
                  onClick={openEditProfile}
                  className="bg-white hover:bg-slate-50 text-slate-700 font-bold p-1.5 rounded border border-slate-200 text-xs flex items-center gap-1.5 transition active:scale-95"
                >
                  <Icon name="Edit" className="w-3.5 h-3.5 text-slate-600" />
                  <span>Ubah Profil</span>
                </button>
              )}
              {activeRole === "Admin" && (
                <button 
                  onClick={() => setIsAdminPanelOpen(true)}
                  className="bg-rose-50 hover:bg-rose-100 text-rose-700 font-bold p-1.5 rounded border border-rose-200 text-xs flex items-center gap-1.5 transition active:scale-95"
                >
                  <Icon name="Settings" className="w-3.5 h-3.5 text-rose-600" />
                  <span>Urus Data List Dropdown</span>
                </button>
              )}
            </div>

            <div className={`px-3 py-1.5 rounded-lg border text-center text-xs font-bold shadow-sm ${
              selectedTeacher.status === "Draft" ? "bg-slate-100 text-slate-700 border-slate-300" :
              selectedTeacher.status.includes("PP1") ? "bg-amber-50 text-amber-700 border-amber-300" :
              selectedTeacher.status.includes("PP2") ? "bg-indigo-50 text-indigo-700 border-indigo-300" :
              "bg-emerald-50 text-emerald-700 border-emerald-300"
            }`}>
              <span className="text-[9px] text-slate-400 block uppercase font-bold">Status Fail</span>
              {selectedTeacher.status}
            </div>

            <button onClick={handleLogout} className="bg-rose-50 hover:bg-rose-100 text-rose-700 p-2.5 rounded-xl border border-rose-200 transition active:scale-95">
              <Icon name="Logout" className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* CORE CONTENT LAYOUT */}
      <div className="max-w-[1700px] mx-auto px-4 py-6 flex-1 w-full flex flex-col lg:flex-row gap-6">
        
        {/* SIDEBAR NAVIGATION */}
        <aside className="w-full lg:w-64 shrink-0 flex flex-col gap-4">
          
          {/* PROFILE CARD */}
          {activeRole === "Teacher" && (
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm text-center">
              <div className="relative inline-block mx-auto group">
                <div className="h-20 w-20 rounded-full border-4 border-slate-100 overflow-hidden bg-slate-100 flex items-center justify-center">
                  {selectedTeacher.avatar ? (
                    <img src={selectedTeacher.avatar} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <span className="text-2xl font-bold text-slate-400">{selectedTeacher.fullName[0]}</span>
                  )}
                </div>
                <label className="absolute bottom-0 right-0 bg-slate-900 hover:bg-slate-800 text-white p-1.5 rounded-full cursor-pointer shadow border border-white transition active:scale-95">
                  <Icon name="Camera" className="w-3.5 h-3.5" />
                  <input type="file" className="hidden" accept="image/*" onChange={handleAvatarChange} />
                </label>
              </div>

              <h3 className="text-sm font-bold text-slate-800 mt-3">{selectedTeacher.fullName}</h3>
              <p className="text-[11px] text-slate-500">{selectedTeacher.grade} • {selectedTeacher.position}</p>
              
              <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-[11px] text-left">
                <div className="flex justify-between"><span className="text-slate-400">Jabatan:</span> <span className="font-bold text-slate-700">{selectedTeacher.department}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">KP:</span> <span className="font-bold text-slate-700">{selectedTeacher.icNumber}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">PP1:</span> <span className="font-bold text-slate-700 truncate max-w-[120px]">{selectedTeacher.pp1Name}</span></div>
                <div className="flex justify-between"><span className="text-slate-400">PP2:</span> <span className="font-bold text-slate-700 truncate max-w-[120px]">{selectedTeacher.pp2Name}</span></div>
              </div>
            </div>
          )}

          {/* MAIN MENU */}
          <nav className="bg-white rounded-xl border border-slate-200 p-2 shadow-sm space-y-1">
            <span className="px-3 py-1 text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Modul Pengguna</span>
            
            <button 
              onClick={() => { setCurrentTab("dashboard"); setReviewingTeacher(null); }}
              className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${currentTab === "dashboard" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <Icon name="BarChart2" className="w-4 h-4 text-teal-600" />
              <span>Utama &amp; Prestasi</span>
            </button>

            {activeRole === "Teacher" && (
              <>
                <button 
                  onClick={() => setCurrentTab("targets")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition ${currentTab === "targets" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon name="FileText" className="w-4 h-4 text-indigo-600" />
                    <span>Helaian Sasaran Kerja</span>
                  </div>
                  <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-full text-[10px]">{activeTeacherTargets.length}</span>
                </button>

                {/* NEW PBPPP SCREEN LINK */}
                <button 
                  onClick={() => setCurrentTab("pbppp")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition ${currentTab === "pbppp" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon name="Award" className="w-4 h-4 text-purple-600" />
                    <span className="text-left leading-tight">Penilaian Bersepadu PBPPP</span>
                  </div>
                </button>

                <button 
                  onClick={() => setCurrentTab("signature")}
                  className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-semibold transition ${currentTab === "signature" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
                >
                  <Icon name="PenTool" className="w-4 h-4 text-amber-600" />
                  <span>Tandatangan Digital</span>
                </button>
              </>
            )}

            <span className="px-3 py-1 pt-3 text-[10px] font-bold text-slate-400 block uppercase tracking-wider">Sistem &amp; Integrasi</span>

            <button 
              onClick={() => setCurrentTab("telemetry")}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition ${currentTab === "telemetry" ? "bg-teal-50 text-teal-700" : "text-slate-600 hover:bg-slate-50"}`}
            >
              <div className="flex items-center gap-2.5">
                <Icon name="Bell" className="w-4 h-4 text-sky-600" />
                <span>Mesej Telegram</span>
              </div>
              <span className="bg-sky-100 text-sky-700 px-1.5 py-0.5 rounded text-[10px] font-bold">Bot Live</span>
            </button>
          </nav>
        </aside>

        {/* MAIN PANEL VIEWPORT */}
        <main className="flex-1 min-w-0 space-y-6">

          {}
          {activeRole === "Teacher" && (
            <div className="bg-gradient-to-tr from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-6 text-white shadow-xl space-y-4">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl md:text-2xl font-black tracking-tight">Selamat Datang, Cikgu {selectedTeacher.fullName} ✨</h2>
                  <p className="text-xs text-indigo-200 mt-1">Helaian Skor Bersepadu • Penilaian e-Keberhasilan &amp; PBPPP KPM</p>
                </div>
                
                <div className="flex gap-2">
                  <button 
                    onClick={() => setCurrentTab("targets")}
                    className="bg-white/10 hover:bg-white/20 text-white font-bold py-2 px-4 rounded-xl text-xs transition border border-white/15"
                  >
                    Buka Helaian Excel
                  </button>
                  <button 
                    onClick={() => handleOpenPdfPreview(selectedTeacher)}
                    className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 px-4 rounded-xl text-xs transition shadow"
                  >
                    Buka PDF Borang Keberhasilan
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                <div>
                  <div className="flex justify-between text-xs font-semibold mb-2">
                    <span className="text-indigo-200 font-sans">Purata Pencapaian Semasa</span>
                    <span className="text-teal-400 font-bold">{avgFinalScore}%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-3 rounded-full overflow-hidden border border-white/5">
                    <div className="bg-gradient-to-r from-teal-400 to-indigo-500 h-full rounded-full" style={{ width: `${Math.min(100, parseFloat(avgFinalScore))}%` }}></div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold">
                  <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                    <span className="text-emerald-400 block mb-1">✔ Selesai</span>
                    <p className="text-slate-300 font-sans">Penetapan Sasaran</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                    <span className="text-emerald-400 block mb-1">✔ Selesai</span>
                    <p className="text-slate-300 font-sans">Penilaian Pertama</p>
                  </div>
                  <div className="bg-white/5 rounded-lg p-2 border border-white/10">
                    <span className="text-amber-400 block mb-1">⏳ Sedang Berjalan</span>
                    <p className="text-slate-300 font-sans">Penilaian Akhir</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {}
          {activeRole === "Teacher" && currentTab === "dashboard" && (
            <div className="space-y-6">
              {/* Interactive 4-Step Tutorial Wizard */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="text-sm md:text-base font-bold text-slate-800 flex items-center gap-2 uppercase tracking-wider">
                    <span className="bg-teal-100 text-teal-800 p-1.5 rounded-lg inline-block">
                      <Icon name="Activity" className="w-4 h-4" />
                    </span>
                    Panduan Aliran Kerja e-Keberhasilan &amp; PBPPP (4 Langkah Mudah)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Sila ikuti turutan langkah di bawah untuk melengkapkan pengisian, penilaian pertama, penilaian akhir, serta pengesahan mentor bagi tahun 2026/2027.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  {/* Step 1 */}
                  <div className="border border-slate-200 hover:border-teal-400 rounded-xl p-4 transition bg-slate-50 relative flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Langkah 1</span>
                        <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full">Selesai</span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-800">Kemaskini Profil &amp; Mentor</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Sahkan maklumat peribadi, Jabatan, serta lantikan Pegawai Penilai (PP1/PP2) yang betul.</p>
                    </div>
                    <button 
                      onClick={openEditProfile}
                      className="mt-4 text-left text-teal-600 hover:text-teal-700 text-[11px] font-bold flex items-center gap-1.5"
                    >
                      <Icon name="Edit" className="w-3.5 h-3.5" />
                      Ubah Profil &rarr;
                    </button>
                  </div>

                  {/* Step 2 */}
                  <div className="border border-slate-200 hover:border-teal-400 rounded-xl p-4 transition bg-slate-50 relative flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Langkah 2</span>
                        <span className={activeTeacherTargets.length > 0 ? "bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full" : "bg-amber-100 text-amber-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-pulse"}>
                          {activeTeacherTargets.length > 0 ? "Selesai" : "Tindakan"}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-800">Penetapan Sasaran Kerja</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Isi Helaian SKT dengan memilih dropdown Kelas, Subjek, Sasaran secara digital.</p>
                    </div>
                    <button 
                      onClick={() => setCurrentTab("targets")}
                      className="mt-4 text-left text-teal-600 hover:text-teal-700 text-[11px] font-bold flex items-center gap-1.5"
                    >
                      <Icon name="FileText" className="w-3.5 h-3.5" />
                      Buka Helaian &rarr;
                    </button>
                  </div>

                  {/* Step 3 */}
                  <div className="border border-slate-200 hover:border-teal-400 rounded-xl p-4 transition bg-slate-50 relative flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Langkah 3</span>
                        <span className={activeTeacherTargets.some(t => t.midAchievement > 0) ? "bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full" : "bg-slate-200 text-slate-600 text-[9px] font-bold px-1.5 py-0.5 rounded-full"}>
                          {activeTeacherTargets.some(t => t.midAchievement > 0) ? "Selesai" : "Belum Mula"}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-800">Penilaian Pertama (Mid)</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Kemas kini pencapaian pertengahan tahun di bawah Penilaian 1 untuk auto-kira skor.</p>
                    </div>
                    <button 
                      onClick={() => setCurrentTab("pbppp")}
                      className="mt-4 text-left text-teal-600 hover:text-teal-700 text-[11px] font-bold flex items-center gap-1.5"
                    >
                      <Icon name="Award" className="w-3.5 h-3.5" />
                      Buka PBPPP Borang &rarr;
                    </button>
                  </div>

                  {/* Step 4 */}
                  <div className="border border-slate-200 hover:border-teal-400 rounded-xl p-4 transition bg-slate-50 relative flex flex-col justify-between shadow-sm">
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Langkah 4</span>
                        <span className={selectedTeacher.status.includes("Completed") ? "bg-emerald-100 text-emerald-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full" : "bg-indigo-100 text-indigo-800 text-[9px] font-bold px-1.5 py-0.5 rounded-full"}>
                          {selectedTeacher.status.includes("Completed") ? "Selesai" : "Proses"}
                        </span>
                      </div>
                      <h4 className="font-bold text-xs text-slate-800">Penilaian Akhir &amp; Hantar</h4>
                      <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">Lengkapkan Penilaian Akhir, serahkan kepada PP1/PP2, lalu tandatangan digital secara rasmi.</p>
                    </div>
                    <button 
                      onClick={() => setCurrentTab("signature")}
                      className="mt-4 text-left text-teal-600 hover:text-teal-700 text-[11px] font-bold flex items-center gap-1.5"
                    >
                      <Icon name="PenTool" className="w-3.5 h-3.5" />
                      Tandatangan &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {}
          {currentTab === "targets" && (
            <div className="space-y-6">
              
              {/* BRANDED WORKBOOK HEADER */}
              <div className="bg-emerald-800 text-white rounded-2xl p-6 shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded border border-emerald-500 uppercase">Helaian Excel Grid</span>
                    <h2 className="text-xl font-extrabold tracking-tight uppercase font-sans">HELAIAN PENETAPAN DAN PENILAIAN KEBERHASILAN (image_68a5ab.png)</h2>
                  </div>
                  <p className="text-xs text-emerald-100">Kemas kini parameter di bawah. Semua formula dikira secara auto berdasarkan pilihan anda.</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleOpenPdfPreview(selectedTeacher)}
                    className="bg-white hover:bg-emerald-50 text-emerald-900 font-bold px-4 py-2 rounded-xl text-xs transition shadow-sm"
                  >
                    PREVIEW PDF KEBERHASILAN
                  </button>
                </div>
              </div>

              {/* SECTION 1: UNIT KURIKULUM */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="bg-emerald-700 text-white px-4 py-3 flex items-center gap-2">
                  <Icon name="BookOpen" className="w-5 h-5" />
                  <h3 className="font-bold text-xs uppercase tracking-wider font-sans">UNIT KURIKULUM</h3>
                </div>

                <div className="p-4 space-y-6">
                  
                  {/* SUB-TABLE 1: SASARAN DAN KEBERHASILAN DALAM PEPERIKSAAN */}
                  <div className="space-y-2">
                    <div className="bg-emerald-50 border-l-4 border-emerald-500 p-2 text-xs font-bold text-emerald-900 font-sans">
                      SASARAN DAN KEBERHASILAN DALAM PEPERIKSAAN
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                        <thead>
                          <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                            <th className="p-2 border">KELAS</th>
                            <th className="p-2 border">SUBJEK / AJAR</th>
                            <th className="p-2 border text-center">N (MURID)</th>
                            <th className="p-2 border text-center">TP/SASARAN GRED</th>
                            <th className="p-2 border text-center">N (SASARAN)</th>
                            <th className="p-2 border bg-blue-50 text-blue-900 text-center">P1 (PP1) N</th>
                            <th className="p-2 border bg-blue-50 text-blue-900 text-center">%</th>
                            <th className="p-2 border bg-yellow-50 text-yellow-900 text-center">P2 (AKH) N</th>
                            <th className="p-2 border bg-yellow-50 text-yellow-900 text-center">%</th>
                            <th className="p-2 border text-center">BUKTI</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y text-slate-600">
                          {targets.filter(t => t.section === "kurikulum_peperiksaan").map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px] focus:bg-white"
                                  value={item.kelas}
                                  onChange={(e) => handleGridCellUpdate(item.id, "kelas", e.target.value)}
                                >
                                  {adminClasses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px] focus:bg-white"
                                  value={item.subjek}
                                  onChange={(e) => handleGridCellUpdate(item.id, "subjek", e.target.value)}
                                >
                                  {adminSubjects.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border">
                                <input 
                                  type="number" 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white font-mono"
                                  value={item.studentCount}
                                  onChange={(e) => handleGridCellUpdate(item.id, "studentCount", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border">
                                <select 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white"
                                  value={item.sasaranGred}
                                  onChange={(e) => handleGridCellUpdate(item.id, "sasaranGred", e.target.value)}
                                >
                                  <option value="A">A</option>
                                  <option value="B">B</option>
                                  <option value="C">C</option>
                                  <option value="Lulus">Lulus</option>
                                </select>
                              </td>
                              <td className="p-1 border">
                                <input 
                                  type="number" 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white font-mono"
                                  value={item.targetValue}
                                  onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border bg-blue-50/50">
                                <button 
                                  onClick={() => handleOpenEvalScreen(item, "mid")}
                                  className="w-12 bg-white rounded border p-1 text-center text-blue-700 hover:bg-blue-100 font-mono"
                                >
                                  {item.midAchievement || 0}
                                </button>
                              </td>
                              <td className="p-2 border text-center font-bold bg-blue-50/50 text-blue-800 font-mono">
                                {item.midScore || 0}%
                              </td>
                              <td className="p-1 border bg-yellow-50/50">
                                <button 
                                  onClick={() => handleOpenEvalScreen(item, "final")}
                                  className="w-12 bg-white rounded border p-1 text-center text-yellow-700 hover:bg-yellow-100 font-mono"
                                >
                                  {item.finalAchievement || 0}
                                </button>
                              </td>
                              <td className="p-2 border text-center font-bold bg-yellow-50/50 text-yellow-800 font-mono">
                                {item.finalScore || 0}%
                              </td>
                              <td className="p-1 border text-center">
                                <button 
                                  onClick={() => handleOpenEvidenceUpload(item)}
                                  className="bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[10px] font-bold"
                                >
                                  Bukti ({item.evidenceFiles?.length || 0})
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SUB-TABLE 2: SASARAN DAN KEBERHASILAN DALAM PENTAKSIRAN BILIK DARJAH */}
                  <div className="space-y-2">
                    <div className="bg-emerald-50 border-l-4 border-emerald-500 p-2 text-xs font-bold text-emerald-900 font-sans">
                      SASARAN DAN KEBERHASILAN DALAM PENTAKSIRAN BILIK DARJAH (PBD)
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                        <thead>
                          <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                            <th className="p-2 border">KELAS</th>
                            <th className="p-2 border">SUBJEK / AJAR</th>
                            <th className="p-2 border text-center">N (MURID)</th>
                            <th className="p-2 border text-center">TP/SASARAN TP</th>
                            <th className="p-2 border text-center">N (SASARAN)</th>
                            <th className="p-2 border bg-blue-50 text-blue-900 text-center">P1 (PP1) N</th>
                            <th className="p-2 border bg-blue-50 text-blue-900 text-center">%</th>
                            <th className="p-2 border bg-yellow-50 text-yellow-900 text-center">P2 (AKH) N</th>
                            <th className="p-2 border bg-yellow-50 text-yellow-900 text-center">%</th>
                            <th className="p-2 border text-center">BUKTI</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y text-slate-600">
                          {targets.filter(t => t.section === "kurikulum_pbd").map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px] focus:bg-white"
                                  value={item.kelas}
                                  onChange={(e) => handleGridCellUpdate(item.id, "kelas", e.target.value)}
                                >
                                  {adminClasses.map((c, i) => <option key={i} value={c}>{c}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px] focus:bg-white"
                                  value={item.subjek}
                                  onChange={(e) => handleGridCellUpdate(item.id, "subjek", e.target.value)}
                                >
                                  {adminSubjects.map((s, i) => <option key={i} value={s}>{s}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border">
                                <input 
                                  type="number" 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white font-mono"
                                  value={item.studentCount}
                                  onChange={(e) => handleGridCellUpdate(item.id, "studentCount", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border">
                                <select 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white"
                                  value={item.sasaranGred}
                                  onChange={(e) => handleGridCellUpdate(item.id, "sasaranGred", e.target.value)}
                                >
                                  <option value="TP6">TP6</option>
                                  <option value="TP5">TP5</option>
                                  <option value="TP4">TP4</option>
                                </select>
                              </td>
                              <td className="p-1 border">
                                <input 
                                  type="number" 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white font-mono"
                                  value={item.targetValue}
                                  onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border bg-blue-50/50">
                                <button 
                                  onClick={() => handleOpenEvalScreen(item, "mid")}
                                  className="w-12 bg-white rounded border p-1 text-center text-blue-700 hover:bg-blue-100 font-mono"
                                >
                                  {item.midAchievement || 0}
                                </button>
                              </td>
                              <td className="p-2 border text-center font-bold bg-blue-50/50 text-blue-800 font-mono">
                                {item.midScore || 0}%
                              </td>
                              <td className="p-1 border bg-yellow-50/50">
                                <button 
                                  onClick={() => handleOpenEvalScreen(item, "final")}
                                  className="w-12 bg-white rounded border p-1 text-center text-yellow-700 hover:bg-yellow-100 font-mono"
                                >
                                  {item.finalAchievement || 0}
                                </button>
                              </td>
                              <td className="p-2 border text-center font-bold bg-yellow-50/50 text-yellow-800 font-mono">
                                {item.finalScore || 0}%
                              </td>
                              <td className="p-1 border text-center">
                                <button 
                                  onClick={() => handleOpenEvidenceUpload(item)}
                                  className="bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[10px] font-bold"
                                >
                                  Bukti ({item.evidenceFiles?.length || 0})
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SUB-TABLE 3: INOVASI */}
                  <div className="space-y-2">
                    <div className="bg-emerald-50 border-l-4 border-emerald-500 p-2 text-xs font-bold text-emerald-900 font-sans">
                      SASARAN DAN KEBERHASILAN DALAM INOVASI / KAJIAN TINDAKAN / MODUL PEMBELAJARAN
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                        <thead>
                          <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                            <th className="p-2 border">BIDANG</th>
                            <th className="p-2 border">SUBJEK / BIDANG TERLIBAT</th>
                            <th className="p-2 border">PERINGKAT</th>
                            <th className="p-2 border text-center">N (SASARAN)</th>
                            <th className="p-2 border bg-blue-50 text-blue-900 text-center">PENILAIAN 1 (%)</th>
                            <th className="p-2 border bg-yellow-50 text-yellow-900 text-center">PENILAIAN 2 (%)</th>
                            <th className="p-2 border text-center">BUKTI</th>
                          </tr>
                        </thead>
                        <tbody className="text-slate-600">
                          {targets.filter(t => t.section === "kurikulum_inovasi").map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                                  value={item.subjek}
                                  onChange={(e) => handleGridCellUpdate(item.id, "subjek", e.target.value)}
                                >
                                  {adminInovasiTypes.map((i, idx) => <option key={idx} value={i}>{i}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                                  value={item.extraFields?.inovasiBidang || "Matematik"}
                                  onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "inovasiBidang")}
                                >
                                  {adminSubjects.map((s, idx) => <option key={idx} value={s}>{s}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border">
                                <select 
                                  className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                                  value={item.extraFields?.peringkat || "Sekolah"}
                                  onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "peringkat")}
                                >
                                  {adminLevels.map((l, idx) => <option key={idx} value={l}>{l}</option>)}
                                </select>
                              </td>
                              <td className="p-1 border text-center">
                                <input 
                                  type="number" 
                                  className="w-16 bg-slate-50 rounded border p-1 text-center font-bold font-mono"
                                  value={item.targetValue}
                                  onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border text-center bg-blue-50 font-bold text-blue-700 font-mono">
                                <button onClick={() => handleOpenEvalScreen(item, "mid")} className="hover:underline">
                                  {item.midScore || 0}%
                                </button>
                              </td>
                              <td className="p-1 border text-center bg-yellow-50 font-bold text-yellow-700 font-mono">
                                <button onClick={() => handleOpenEvalScreen(item, "final")} className="hover:underline">
                                  {item.finalScore || 0}%
                                </button>
                              </td>
                              <td className="p-1 border text-center">
                                <button 
                                  onClick={() => handleOpenEvidenceUpload(item)}
                                  className="bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[10px] font-bold"
                                >
                                  Bukti ({item.evidenceFiles?.length || 0})
                                </button>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* SUB-TABLE 4: GURU DALAM PENCAPAIAN PDPC */}
                  <div className="space-y-2">
                    <div className="bg-emerald-50 border-l-4 border-emerald-500 p-2 text-xs font-bold text-emerald-900 font-sans">
                      SASARAN DAN KEBERHASILAN GURU DALAM PENCAPAIAN PDPC
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                        <thead>
                          <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                            <th className="p-2 border">ASPEK</th>
                            <th className="p-2 border text-center">N (SASARAN MARKAH %)</th>
                            <th className="p-2 border bg-blue-50 text-blue-900 text-center font-mono">PENCERAPAN 1 (%)</th>
                            <th className="p-2 border bg-yellow-50 text-yellow-900 text-center font-mono">PENCERAPAN 2 (%)</th>
                          </tr>
                        </thead>
                        <tbody className="text-slate-600">
                          {targets.filter(t => t.section === "kurikulum_pdpc").map((item) => (
                            <tr key={item.id} className="hover:bg-slate-50">
                              <td className="p-2 border font-bold text-slate-700">{item.subjek}</td>
                              <td className="p-1 border text-center">
                                <input 
                                  type="number" 
                                  className="w-24 bg-slate-50 rounded border p-1 text-center font-bold font-mono"
                                  value={item.targetValue}
                                  onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border text-center bg-blue-50 font-mono">
                                <input 
                                  type="number" 
                                  className="w-24 bg-slate-50 rounded border p-1 text-center font-bold text-blue-700 focus:bg-white"
                                  value={item.midAchievement}
                                  onChange={(e) => handleGridCellUpdate(item.id, "midAchievement", parseInt(e.target.value) || 0)}
                                />
                              </td>
                              <td className="p-1 border text-center bg-yellow-50 font-mono">
                                <input 
                                  type="number" 
                                  className="w-24 bg-slate-50 rounded border p-1 text-center font-bold text-yellow-700 focus:bg-white"
                                  value={item.finalAchievement}
                                  onChange={(e) => handleGridCellUpdate(item.id, "finalAchievement", parseInt(e.target.value) || 0)}
                                />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                </div>
              </div>

              {/* SECTION 2: UNIT HAL EHWAL MURID (HEM) */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="bg-emerald-700 text-white px-4 py-3 flex items-center gap-2">
                  <Icon name="Users" className="w-5 h-5" />
                  <h3 className="font-bold text-xs uppercase tracking-wider font-sans">UNIT HAL EHWAL MURID (HEM)</h3>
                </div>

                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                    <thead>
                      <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                        <th className="p-2 border">TUGAS KHAS HEM</th>
                        <th className="p-2 border">DATA / TUGASAN</th>
                        <th className="p-2 border">KEYIN DI</th>
                        <th className="p-2 border text-center">SASARAN BILANGAN</th>
                        <th className="p-2 border bg-blue-50 text-blue-900 text-center">PENILAIAN 1</th>
                        <th className="p-2 border bg-yellow-50 text-yellow-900 text-center">PENILAIAN 2</th>
                        <th className="p-2 border text-center">BUKTI</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600">
                      {targets.filter(t => t.section === "hem").map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="p-1 border">
                            <select 
                              className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                              value={item.extraFields?.tugasKhas || "Guru Kelas"}
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "tugasKhas")}
                            >
                              {adminHemTasks.map((t, idx) => <option key={idx} value={t}>{t}</option>)}
                            </select>
                          </td>
                          <td className="p-1 border">
                            <input 
                              type="text" 
                              className="w-full bg-slate-50 rounded border p-1 text-xs"
                              value={item.extraFields?.dataTugasan || ""}
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "dataTugasan")}
                            />
                          </td>
                          <td className="p-1 border">
                            <input 
                              type="text" 
                              className="w-full bg-slate-50 rounded border p-1 text-xs"
                              value={item.extraFields?.keyinDi || ""}
                              placeholder="cth: sistem IDM"
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "keyinDi")}
                            />
                          </td>
                          <td className="p-1 border text-center">
                            <input 
                              type="number" 
                              className="w-16 bg-slate-50 rounded border p-1 text-center font-bold font-mono"
                              value={item.targetValue}
                              onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                            />
                          </td>
                          <td className="p-1 border bg-blue-50/50 text-center">
                            <button onClick={() => handleOpenEvalScreen(item, "mid")} className="font-bold text-blue-700 hover:underline font-mono">
                              {item.midAchievement || 0} ({item.midScore || 0}%)
                            </button>
                          </td>
                          <td className="p-1 border bg-yellow-50/50 text-center">
                            <button onClick={() => handleOpenEvalScreen(item, "final")} className="font-bold text-yellow-700 hover:underline font-mono">
                              {item.finalAchievement || 0} ({item.finalScore || 0}%)
                            </button>
                          </td>
                          <td className="p-1 border text-center">
                            <button 
                              onClick={() => handleOpenEvidenceUpload(item)}
                              className="bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[10px] font-bold"
                            >
                              Bukti ({item.evidenceFiles?.length || 0})
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECTION 3: UNIT KO-KURIKULUM */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="bg-emerald-700 text-white px-4 py-3 flex items-center gap-2">
                  <Icon name="Activity" className="w-5 h-5" />
                  <h3 className="font-bold text-xs uppercase tracking-wider font-sans">UNIT KO-KURIKULUM</h3>
                </div>

                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                    <thead>
                      <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                        <th className="p-2 border">UNIFORM / KELAB / PERSATUAN</th>
                        <th className="p-2 border text-center">BIL AHLI</th>
                        <th className="p-2 border text-center">SASARAN BIL PENYERTAAN (MURID)</th>
                        <th className="p-2 border font-sans">PERINGKAT</th>
                        <th className="p-2 border bg-blue-50 text-blue-900 text-center font-mono">PENILAIAN 1</th>
                        <th className="p-2 border bg-yellow-50 text-yellow-900 text-center font-mono">PENILAIAN 2</th>
                        <th className="p-2 border text-center">BUKTI</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600">
                      {targets.filter(t => t.section === "koko").map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="p-1 border">
                            <select 
                              className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                              value={item.subjek}
                              onChange={(e) => handleGridCellUpdate(item.id, "subjek", e.target.value)}
                            >
                              {adminKokoUnits.map((u, idx) => <option key={idx} value={u}>{u}</option>)}
                            </select>
                          </td>
                          <td className="p-1 border text-center font-mono">
                            <input 
                              type="number" 
                              className="w-16 bg-slate-50 rounded border p-1 text-center focus:bg-white"
                              value={item.extraFields?.bilAhli || 0}
                              onChange={(e) => handleGridCellUpdate(item.id, parseInt(e.target.value) || 0, null, "bilAhli")}
                            />
                          </td>
                          <td className="p-1 border text-center font-mono">
                            <input 
                              type="number" 
                              className="w-16 bg-slate-50 rounded border p-1 text-center font-bold focus:bg-white"
                              value={item.targetValue}
                              onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                            />
                          </td>
                          <td className="p-1 border">
                            <select 
                              className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                              value={item.extraFields?.peringkat || "Daerah"}
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "peringkat")}
                            >
                              {adminLevels.map((l, idx) => <option key={idx} value={l}>{l}</option>)}
                            </select>
                          </td>
                          <td className="p-1 border bg-blue-50/50 text-center font-mono">
                            <button onClick={() => handleOpenEvalScreen(item, "mid")} className="font-bold text-blue-700 hover:underline">
                              {item.midAchievement || 0} ({item.midScore || 0}%)
                            </button>
                          </td>
                          <td className="p-1 border bg-yellow-50/50 text-center font-mono">
                            <button onClick={() => handleOpenEvalScreen(item, "final")} className="font-bold text-yellow-700 hover:underline">
                              {item.finalAchievement || 0} ({item.finalScore || 0}%)
                            </button>
                          </td>
                          <td className="p-1 border text-center">
                            <button 
                              onClick={() => handleOpenEvidenceUpload(item)}
                              className="bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[10px] font-bold"
                            >
                              Bukti ({item.evidenceFiles?.length || 0})
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* SECTION 4: SUMBANGAN LUAR */}
              <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                <div className="bg-emerald-700 text-white px-4 py-3 flex items-center gap-2">
                  <Icon name="CheckCircle" className="w-5 h-5" />
                  <h3 className="font-bold text-xs uppercase tracking-wider font-sans">SUMBANGAN LUAR</h3>
                </div>

                <div className="p-4 overflow-x-auto">
                  <table className="w-full text-[11px] border-collapse text-left border border-slate-200">
                    <thead>
                      <tr className="bg-slate-50 border-b text-slate-700 font-bold">
                        <th className="p-2 border">TUGAS</th>
                        <th className="p-2 border">AKTIVITI</th>
                        <th className="p-2 border">PERINGKAT</th>
                        <th className="p-2 border text-center">SASARAN N (KALI)</th>
                        <th className="p-2 border bg-blue-50 text-blue-900 text-center font-mono">PENILAIAN 1 (%)</th>
                        <th className="p-2 border bg-yellow-50 text-yellow-900 text-center font-mono">PENILAIAN 2 (%)</th>
                        <th className="p-2 border text-center">BUKTI</th>
                      </tr>
                    </thead>
                    <tbody className="text-slate-600">
                      {targets.filter(t => t.section === "sumbangan").map((item) => (
                        <tr key={item.id} className="hover:bg-slate-50">
                          <td className="p-1 border">
                            <select 
                              className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                              value={item.extraFields?.tugas || "menjadi AJK"}
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "tugas")}
                            >
                              {adminContributions.map((c, idx) => <option key={idx} value={c}>{c}</option>)}
                            </select>
                          </td>
                          <td className="p-1 border">
                            <input 
                              type="text" 
                              className="w-full bg-slate-50 rounded border p-1 text-xs"
                              value={item.extraFields?.aktiviti || ""}
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "aktiviti")}
                            />
                          </td>
                          <td className="p-1 border">
                            <select 
                              className="w-full bg-slate-50 rounded border p-1 text-[11px]"
                              value={item.extraFields?.peringkat || "daerah"}
                              onChange={(e) => handleGridCellUpdate(item.id, e.target.value, null, "peringkat")}
                            >
                              {adminLevels.map((l, idx) => <option key={idx} value={l}>{l}</option>)}
                            </select>
                          </td>
                          <td className="p-1 border text-center font-mono">
                            <input 
                              type="number" 
                              className="w-16 bg-slate-50 rounded border p-1 text-center font-bold focus:bg-white"
                              value={item.targetValue}
                              onChange={(e) => handleGridCellUpdate(item.id, "targetValue", parseInt(e.target.value) || 0)}
                            />
                          </td>
                          <td className="p-1 border bg-blue-50/50 text-center font-bold text-blue-700 font-mono">
                            <button onClick={() => handleOpenEvalScreen(item, "mid")} className="hover:underline">
                              {item.midScore || 0}%
                            </button>
                          </td>
                          <td className="p-1 border bg-yellow-50/50 text-center font-bold text-yellow-700 font-mono">
                            <button onClick={() => handleOpenEvalScreen(item, "final")} className="hover:underline">
                              {item.finalScore || 0}%
                            </button>
                          </td>
                          <td className="p-1 border text-center">
                            <button 
                              onClick={() => handleOpenEvidenceUpload(item)}
                              className="bg-slate-100 hover:bg-slate-200 px-2 py-1 rounded text-[10px] font-bold"
                            >
                              Bukti ({item.evidenceFiles?.length || 0})
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {}
          {currentTab === "pbppp" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-8 shadow-sm space-y-6">
              
              {/* BRANDED INTERACTIVE PANEL TOOLBAR */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50 border rounded-xl p-4 print:hidden">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase flex items-center gap-1.5 font-sans">
                    <Icon name="Award" className="w-5 h-5 text-purple-600" />
                    Penilaian Bersepadu Pegawai Perkhidmatan Pendidikan (PBPPP)
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">Sila semak &amp; urus fasa pencapaian keberhasilan di bawah.</p>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-xs font-bold text-slate-700 whitespace-nowrap">PILIH FASA PENILAIAN:</label>
                  <select
                    className="bg-white border text-xs font-bold rounded-lg p-2 text-slate-800 focus:ring-2 focus:ring-teal-500"
                    value={pbpppPhase}
                    onChange={(e) => setPbpppPhase(e.target.value)}
                  >
                    <option value="pertama">Penilaian Pertama (Pertengahan Tahun)</option>
                    <option value="kedua">Penilaian Kedua / Akhir (Akhir Tahun)</option>
                  </select>
                </div>
              </div>

              {/* BORANG KEBERHASILAN (REPLICATING SCREENSHOT 2026-06-21 072332.png EXACTLY) */}
              <div className="border border-slate-800 p-6 bg-white space-y-6" id="pbppp-printable-sheet">
                
                {/* BORANG HEADER */}
                <div className="text-center space-y-1 relative pb-4 border-b border-slate-300">
                  <div className="absolute right-0 top-0 w-16 h-16 opacity-80">
                    <svg viewBox="0 0 100 100" className="w-12 h-12 ml-auto" fill="currentColor">
                      <rect x="20" y="20" width="60" height="60" fill="none" stroke="black" strokeWidth="6" />
                      <path d="M20 50 L80 50 M50 20 L50 80" stroke="black" strokeWidth="4" />
                    </svg>
                  </div>
                  <h2 className="text-sm md:text-base font-black tracking-wider uppercase font-sans">PENILAIAN BERSEPADU PEGAWAI PERKHIDMATAN PENDIDIKAN</h2>
                  <h3 className="text-xs md:text-sm font-bold uppercase font-sans text-slate-800">BORANG KEBERHASILAN</h3>
                  <h4 className="text-xs font-bold font-mono">TAHUN 2026</h4>
                </div>

                {/* BORANG PROFILE META FIELDS */}
                <div className="grid grid-cols-1 md:grid-cols-2 text-xs border border-slate-800 divide-y md:divide-y-0 md:divide-x divide-slate-800">
                  <div className="divide-y divide-slate-800">
                    <div className="grid grid-cols-3 p-2 font-sans">
                      <span className="font-bold uppercase">NAMA PYD</span>
                      <span className="col-span-2 font-medium">{selectedTeacher.fullName}</span>
                    </div>
                    <div className="grid grid-cols-3 p-2 font-sans">
                      <span className="font-bold uppercase">NO.K.P.</span>
                      <span className="col-span-2 font-mono">{selectedTeacher.icNumber}</span>
                    </div>
                    <div className="grid grid-cols-3 p-2 font-sans">
                      <span className="font-bold uppercase">JAWATAN</span>
                      <span className="col-span-2 uppercase font-medium">{selectedTeacher.position}</span>
                    </div>
                  </div>
                  <div className="divide-y divide-slate-800">
                    <div className="grid grid-cols-3 p-2 font-sans">
                      <span className="font-bold uppercase">GRED</span>
                      <span className="col-span-2 font-mono">{selectedTeacher.grade}</span>
                    </div>
                    <div className="grid grid-cols-3 p-2 font-sans">
                      <span className="font-bold uppercase">TEMPAT BERTUGAS</span>
                      <span className="col-span-2 uppercase font-medium">SMK BANDAU</span>
                    </div>
                  </div>
                </div>

                {/* BORANG MAIN TABLE (Screenshot 2026-06-21 072332.png Layout) */}
                <div className="overflow-x-auto pt-4">
                  <table className="w-full text-[10px] border-collapse text-left border-2 border-slate-800">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-800 font-bold text-center divide-x divide-slate-800">
                        <th className="p-2 border border-slate-800 w-[12%] text-slate-800 uppercase font-sans">BIDANG TUGAS/<br/>FUNGSI/<br/>AKAUNTABILITI</th>
                        <th className="p-1 border border-slate-800 w-[4%] text-slate-800 font-sans">BIL</th>
                        <th className="p-2 border border-slate-800 w-[40%] text-slate-800 uppercase font-sans">SASARAN KEBERHASILAN</th>
                        <th className={`p-2 border border-slate-800 w-[10%] text-slate-800 uppercase font-sans ${pbpppPhase === 'pertama' ? 'bg-teal-50 text-teal-900 border-2 border-teal-600' : ''}`}>PENCAPAIAN SEMASA PENILAIAN PERTAMA</th>
                        <th className={`p-1 border border-slate-800 w-[8%] text-slate-800 uppercase font-sans ${pbpppPhase === 'pertama' ? 'bg-teal-50 text-teal-900 border-2 border-teal-600' : ''}`}>PENILAIAN PERTAMA (%)</th>
                        <th className="p-2 border border-slate-800 w-[8%] text-slate-800 uppercase font-sans">STATUS SASARAN</th>
                        <th className={`p-2 border border-slate-800 w-[10%] text-slate-800 uppercase font-sans ${pbpppPhase === 'kedua' ? 'bg-purple-50 text-purple-900 border-2 border-purple-600' : ''}`}>PENCAPAIAN PENILAIAN AKHIR</th>
                        <th className={`p-1 border border-slate-800 w-[8%] text-slate-800 uppercase font-sans ${pbpppPhase === 'kedua' ? 'bg-purple-50 text-purple-900 border-2 border-purple-600' : ''}`}>PENILAIAN AKHIR (%)</th>
                        <th className="p-2 border border-slate-800 w-[10%] text-slate-800 uppercase font-sans">CATATAN</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 text-slate-800 font-serif">
                      {pbpppRows.length === 0 ? (
                        <tr>
                          <td colSpan={9} className="p-4 text-center italic text-slate-400">Tiada sasaran keberhasilan dimasukkan lagi.</td>
                        </tr>
                      ) : (
                        pbpppRows.map((item, index) => (
                          <tr key={item.id} className="hover:bg-slate-50/50 divide-x divide-slate-800">
                            {/* CATEGORY AKAUNTABILITI CELL (Renders dynamically) */}
                            <td className="p-2 border border-slate-800 font-bold uppercase text-slate-700 bg-slate-50/30 font-sans leading-relaxed text-center">
                              {item.displayCat}
                            </td>
                            <td className="p-1 border border-slate-800 text-center font-mono font-bold">
                              {index + 1}
                            </td>
                            {/* DYNAMIC COMPILED STATEMENT */}
                            <td className="p-2 border border-slate-800 leading-relaxed text-[11px] font-sans">
                              {item.description}
                            </td>
                            {/* MID ACHIEVEMENT INPUT */}
                            <td className={`p-1 border border-slate-800 text-center ${pbpppPhase === 'pertama' ? 'bg-teal-50/20' : ''}`}>
                              <input
                                type="number"
                                className="w-full bg-transparent text-center focus:outline-none font-bold font-mono text-[11px]"
                                value={item.midAchievement || 0}
                                onChange={(e) => handleGridCellUpdate(item.id, "midAchievement", parseInt(e.target.value) || 0)}
                              />
                            </td>
                            {/* MID % AUTO CALCULATION */}
                            <td className={`p-1 border border-slate-800 text-center font-bold font-mono text-emerald-800 text-[11px] ${pbpppPhase === 'pertama' ? 'bg-teal-50/40' : ''}`}>
                              {(item.midScore || 0).toFixed(1)}%
                            </td>
                            {/* STATUS SASARAN DROPDOWN */}
                            <td className="p-1 border border-slate-800 text-center">
                              <select
                                className="bg-transparent text-center focus:outline-none font-bold font-sans text-[10px] uppercase w-full cursor-pointer"
                                value={item.statusSasaran || "Kekal"}
                                onChange={(e) => handleGridCellUpdate(item.id, "statusSasaran", e.target.value)}
                              >
                                <option value="Kekal">Kekal</option>
                                <option value="Pinda">Pinda</option>
                                <option value="Gugur">Gugur</option>
                                <option value="Baharu">Baharu</option>
                              </select>
                            </td>
                            {/* FINAL ACHIEVEMENT INPUT */}
                            <td className={`p-1 border border-slate-800 text-center ${pbpppPhase === 'kedua' ? 'bg-purple-50/20' : ''}`}>
                              <input
                                type="number"
                                className="w-full bg-transparent text-center focus:outline-none font-bold font-mono text-[11px]"
                                value={item.finalAchievement || 0}
                                onChange={(e) => handleGridCellUpdate(item.id, "finalAchievement", parseInt(e.target.value) || 0)}
                              />
                            </td>
                            {/* FINAL % AUTO CALCULATION */}
                            <td className={`p-1 border border-slate-800 text-center font-bold font-mono text-indigo-800 text-[11px] ${pbpppPhase === 'kedua' ? 'bg-purple-50/40' : ''}`}>
                              {(item.finalScore || 0).toFixed(1)}%
                            </td>
                            {/* CATATAN */}
                            <td className="p-1 border border-slate-800">
                              <input
                                type="text"
                                className="w-full bg-transparent focus:outline-none text-[10px] font-sans px-1"
                                placeholder="cth: Selesai"
                                value={item.catatan || ""}
                                onChange={(e) => handleGridCellUpdate(item.id, "catatan", e.target.value)}
                              />
                            </td>
                          </tr>
                        ))
                      )}

                      {/* SUMMARY FOOTE LINES (Screenshot 2026-06-21 072332.png EXACT FORMULAS) */}
                      <tr className="divide-x divide-slate-800 bg-slate-50 font-sans text-[10px] font-bold">
                        <td colSpan={3} className="p-2 text-right border border-slate-800 uppercase">BILANGAN SASARAN YANG DINILAI</td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-xs">{pbpppRows.length}</td>
                        <td className="bg-slate-200 border border-slate-800"></td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-xs">{pbpppRows.length}</td>
                        <td className="border border-slate-800"></td>
                      </tr>
                      <tr className="divide-x divide-slate-800 bg-slate-50 font-sans text-[10px] font-bold">
                        <td colSpan={3} className="p-2 text-right border border-slate-800 uppercase">JUMLAH MARKAH</td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-xs text-emerald-800">
                          {pbpppRows.reduce((sum, i) => sum + (i.midScore || 0), 0).toFixed(1)}%
                        </td>
                        <td className="bg-slate-200 border border-slate-800"></td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-xs text-indigo-800">
                          {pbpppRows.reduce((sum, i) => sum + (i.finalScore || 0), 0).toFixed(1)}%
                        </td>
                        <td className="border border-slate-800"></td>
                      </tr>
                      <tr className="divide-x divide-slate-800 bg-slate-50 font-sans text-[10px] font-bold">
                        <td colSpan={3} className="p-2 text-right border border-slate-800 uppercase">PURATA PENCAPAIAN</td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-xs text-emerald-800">
                          {avgMidScore}%
                        </td>
                        <td className="bg-slate-200 border border-slate-800"></td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-xs text-indigo-800">
                          {avgFinalScore}%
                        </td>
                        <td className="border border-slate-800"></td>
                      </tr>
                      <tr className="divide-x divide-slate-800 bg-slate-50 font-sans text-[10px] font-bold">
                        <td colSpan={3} className="p-2 text-right border border-slate-800 uppercase">SKOR (PBPPP SCALE)</td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-sm text-emerald-800">
                          {pbpppRows.length > 0 ? (parseFloat(avgMidScore) / 20).toFixed(2) : "0.00"} / 5
                        </td>
                        <td className="bg-slate-200 border border-slate-800"></td>
                        <td colSpan={2} className="p-2 text-center border border-slate-800 font-mono text-sm text-indigo-800">
                          {pbpppRows.length > 0 ? (parseFloat(avgFinalScore) / 20).toFixed(2) : "0.00"} / 5
                        </td>
                        <td className="border border-slate-800"></td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* SIGNATURE FIELDS (Tandatangan & Tarikh Grid) */}
                <div className="pt-6">
                  <div className="bg-slate-100 p-2 text-[10px] font-bold uppercase border border-slate-800 border-b-0 text-center font-sans">
                    TANDATANGAN DAN TARIKH PENGESAHAN KPM
                  </div>
                  <table className="w-full text-[9px] border-collapse text-left border border-slate-800">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-800 font-bold text-center divide-x divide-slate-800">
                        <th className="p-2 border border-slate-800 w-[20%]">PERANAN</th>
                        <th className="p-2 border border-slate-800 w-[20%]">PENETAPAN SASARAN</th>
                        <th className="p-2 border border-slate-800 w-[15%]">PENILAIAN PERTAMA</th>
                        <th className="p-2 border border-slate-800 w-[15%]">SEMAKAN SASARAN</th>
                        <th className="p-2 border border-slate-800 w-[15%]">PENILAIAN AKHIR</th>
                        <th className="p-2 border border-slate-800 w-[15%]">CATATAN</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800 font-sans text-center">
                      <tr className="divide-x divide-slate-800">
                        <td className="p-2 border border-slate-800 font-bold uppercase bg-slate-50/50">PP1 (PK Pentadbiran)</td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp1 ? <span className="text-emerald-600 font-bold">✔ DISAHKAN</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp1 ? <span className="text-emerald-600 font-bold">✔ DISEMAL</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp1 ? <span className="text-emerald-600 font-bold">✔ SELESAI</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp1 ? <span className="text-emerald-600 font-bold">✔ LULUS</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800 font-serif italic text-slate-500">Semakan Sempurna</td>
                      </tr>
                      <tr className="divide-x divide-slate-800">
                        <td className="p-2 border border-slate-800 font-bold uppercase bg-slate-50/50">PP2 (Pengetua)</td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp2 ? <span className="text-emerald-600 font-bold">✔ DISAHKAN</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp2 ? <span className="text-emerald-600 font-bold">✔ DISEMAL</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp2 ? <span className="text-emerald-600 font-bold">✔ SELESAI</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.pp2 ? <span className="text-emerald-600 font-bold">✔ LULUS</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800 font-serif italic text-slate-500">Ulasan Dilampir</td>
                      </tr>
                      <tr className="divide-x divide-slate-800">
                        <td className="p-2 border border-slate-800 font-bold uppercase bg-slate-50/50">PYD (Allyzabeth)</td>
                        <td className="p-2 border border-slate-800">
                          {signatures.teacher ? <span className="text-emerald-600 font-bold">✔ T/TANGAN</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.teacher ? <span className="text-emerald-600 font-bold">✔ T/TANGAN</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.teacher ? <span className="text-emerald-600 font-bold">✔ T/TANGAN</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800">
                          {signatures.teacher ? <span className="text-emerald-600 font-bold">✔ T/TANGAN</span> : <span className="text-slate-400 italic">Belum Selesai</span>}
                        </td>
                        <td className="p-2 border border-slate-800 font-serif italic text-slate-500">Sedia dihantar</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

              </div>

              {/* ACTION TOOLBAR BOTTOM */}
              <div className="flex justify-end gap-2 pt-4 print:hidden">
                <button
                  onClick={() => window.print()}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-6 rounded-xl text-xs transition"
                >
                  Cetak Borang Keberhasilan PBPPP
                </button>
              </div>

            </div>
          )}

          {}
          {activeRole === "Admin" && currentTab === "dashboard" && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-rose-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-rose-500 text-[10px] font-bold uppercase rounded tracking-wider">Pusat Analitis</span>
                    <h2 className="text-xl font-bold uppercase tracking-wide">Pusat Analitis &amp; Pentadbiran Utama</h2>
                  </div>
                  <p className="text-xs text-rose-100 mt-1">Menguruskan Prestasi Guru KPM SMK Bandau Sabah bagi Sesi Akademik 2026/2027.</p>
                </div>
                <button
                  onClick={() => setIsAdminPanelOpen(true)}
                  className="bg-white text-rose-700 font-extrabold px-4 py-2.5 rounded-xl text-xs shadow hover:bg-slate-50 transition"
                >
                  Urus Data Dropdown Grid
                </button>
              </div>

              {/* STATS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-2 relative overflow-hidden">
                  <span className="text-xs font-bold text-slate-400 uppercase block">Teachers Completed</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-black text-slate-800">78%</span>
                    <span className="text-xs font-bold text-teal-600">Sasar 100%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-teal-500 h-full rounded-full" style={{ width: "78%" }}></div>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-1 relative overflow-hidden">
                  <span className="text-xs font-bold text-slate-400 uppercase block">Pending PP1</span>
                  <span className="text-3xl font-black text-amber-600 block font-mono">12</span>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-1 relative overflow-hidden">
                  <span className="text-xs font-bold text-slate-400 uppercase block">Pending PP2</span>
                  <span className="text-3xl font-black text-indigo-600 block font-mono">5</span>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-1 relative overflow-hidden">
                  <span className="text-xs font-bold text-slate-400 uppercase block">Completed</span>
                  <span className="text-3xl font-black text-emerald-600 block font-mono">63</span>
                </div>
              </div>

              {/* HEATMAP */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Peta Haba Prestasi Mengikut Jabatan (KPM Benchmark)</h3>
                  <p className="text-xs text-slate-400">Purata Pencapaian KPI Keberhasilan Guru merentasi 4 Jabatan Utama</p>
                </div>

                <div className="space-y-4 pt-2 font-mono">
                  {[
                    { name: "Jabatan Bahasa", val: "95%", style: "bg-gradient-to-r from-emerald-400 to-teal-500" },
                    { name: "Sains & Matematik", val: "90%", style: "bg-gradient-to-r from-teal-400 to-indigo-500" },
                    { name: "Jabatan Kemanusiaan", val: "82%", style: "bg-gradient-to-r from-amber-400 to-orange-500" },
                    { name: "Teknik & Vokasional", val: "75%", style: "bg-gradient-to-r from-rose-400 to-orange-500" }
                  ].map((dept, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between items-center text-xs font-bold text-slate-700">
                        <span className="font-sans">{dept.name}</span>
                        <span className="text-slate-900">{dept.val}</span>
                      </div>
                      <div className="w-full bg-slate-150 h-4 rounded-lg overflow-hidden flex">
                        <div className={`${dept.style} h-full rounded-lg`} style={{ width: dept.val }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TEACHERS LIST FOR REPORTS */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Senarai Laporan Digital Guru (Sokongan PDF Preview &amp; Cetak)</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {teachers.map((t) => (
                    <div key={t.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex justify-between items-center hover:border-indigo-400 transition">
                      <div>
                        <h4 className="font-bold text-slate-800 text-sm">{t.fullName}</h4>
                        <p className="text-[11px] text-slate-400">{t.grade} • {t.department}</p>
                      </div>
                      <button
                        onClick={() => handleOpenPdfPreview(t)}
                        className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-2 px-4 rounded-lg text-xs transition"
                      >
                        Buka PDF Preview
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {}
          {(activeRole === "PP1" || activeRole === "PP2") && reviewingTeacher && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div className="flex justify-between items-center border-b pb-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => { setReviewingTeacher(null); setTempReviewComment(""); }}
                    className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 border transition"
                  >
                    <Icon name="ChevronLeft" className="w-4 h-4" />
                  </button>
                  <div>
                    <h2 className="text-lg font-bold text-slate-800 uppercase">Review Teacher SKT</h2>
                    <p className="text-xs text-slate-500">Menilai: Cikgu {reviewingTeacher.fullName}</p>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {targets.filter(item => item.teacherId === reviewingTeacher.id).map((t, idx) => (
                  <div key={t.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="bg-slate-200 text-slate-800 text-[10px] uppercase font-bold px-2 py-0.5 rounded">
                        Kategori {idx + 1}: {t.category}
                      </span>
                      <span className="text-xs font-bold text-slate-700">Sasaran: {t.targetValue}</span>
                    </div>
                    <p className="text-xs text-slate-800 font-semibold">{t.description}</p>
                    <div className="flex justify-between items-center text-xs pt-2 border-t">
                      <span>Pencapaian Akhir: <strong>{t.finalAchievement || 0}</strong> ({t.finalScore || 0}%)</span>
                      <button
                        onClick={() => handleOpenEvidenceUpload(t)}
                        className="bg-white border text-slate-700 px-2.5 py-1 rounded text-[10px] font-bold shadow-sm"
                      >
                        Evidence ({t.evidenceFiles?.length || 0})
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold text-slate-700 uppercase">Ulasan Penilaian Rasmi ({activeRole})</label>
                </div>
                <textarea
                  rows={4}
                  className="w-full border border-slate-200 rounded-xl p-3 text-xs text-slate-800 focus:ring-2 focus:ring-teal-500"
                  placeholder="Masukkan ulasan maklumbalas penilaian rasmi anda..."
                  value={tempReviewComment}
                  onChange={(e) => setTempReviewComment(e.target.value)}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => handleReviewAction(reviewingTeacher.id, false)}
                  className="w-1/2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 font-bold py-3 rounded-xl text-xs transition"
                >
                  Return (Pindaan Draf)
                </button>
                <button
                  onClick={() => handleReviewAction(reviewingTeacher.id, true)}
                  className="w-1/2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl text-xs transition shadow-md"
                >
                  Approve (Sahkan Sasaran)
                </button>
              </div>
            </div>
          )}

          {}
          {currentTab === "signature" && (
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
              <div>
                <h2 className="text-lg font-bold text-slate-800">Panel Pengesahan Tandatangan Digital</h2>
                <p className="text-xs text-slate-500">Sila masukkan pengesahan tanda tangan rasmi di bawah.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border border-slate-200 rounded-xl p-4 flex flex-col items-center text-center bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Tandatangan Guru</span>
                  <div className="bg-white border border-slate-200 rounded-lg w-full h-32 flex items-center justify-center overflow-hidden mb-3">
                    {signatures.teacher ? (
                      <img src={signatures.teacher} alt="Guru Signature" className="max-h-full object-contain" />
                    ) : (
                      <span className="text-xs text-slate-400 italic">Belum Ditandatangan</span>
                    )}
                  </div>
                  {signatures.teacherDate && (
                    <span className="text-[10px] text-slate-500 block mb-3 font-mono">Tarikh: {signatures.teacherDate}</span>
                  )}
                  {activeRole === "Teacher" && (
                    <button 
                      onClick={() => { setSignRole("teacher"); setIsSignOpen(true); }}
                      className="bg-teal-600 hover:bg-teal-700 text-white font-bold py-2 px-4 rounded-lg text-xs transition animate-pulse"
                    >
                      {signatures.teacher ? "Kemas Kini" : "Tandatangan"}
                    </button>
                  )}
                </div>

                <div className="border border-slate-200 rounded-xl p-4 flex flex-col items-center text-center bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Tandatangan PP1</span>
                  <div className="bg-white border border-slate-200 rounded-lg w-full h-32 flex items-center justify-center overflow-hidden mb-3">
                    {signatures.pp1 ? (
                      <img src={signatures.pp1} alt="PP1 Signature" className="max-h-full object-contain" />
                    ) : (
                      <span className="text-xs text-slate-400 italic">Belum Ditandatangan</span>
                    )}
                  </div>
                  {signatures.pp1Date && (
                    <span className="text-[10px] text-slate-500 block mb-3 font-mono">Tarikh: {signatures.pp1Date}</span>
                  )}
                  {activeRole === "PP1" && (
                    <button 
                      onClick={() => { setSignRole("pp1"); setIsSignOpen(true); }}
                      className="bg-amber-600 hover:bg-amber-700 text-white font-bold py-2 px-4 rounded-lg text-xs transition"
                    >
                      {signatures.pp1 ? "Kemas Kini" : "Tandatangan"}
                    </button>
                  )}
                </div>

                <div className="border border-slate-200 rounded-xl p-4 flex flex-col items-center text-center bg-slate-50">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-2">Tandatangan PP2</span>
                  <div className="bg-white border border-slate-200 rounded-lg w-full h-32 flex items-center justify-center overflow-hidden mb-3">
                    {signatures.pp2 ? (
                      <img src={signatures.pp2} alt="PP2 Signature" className="max-h-full object-contain" />
                    ) : (
                      <span className="text-xs text-slate-400 italic">Belum Ditandatangan</span>
                    )}
                  </div>
                  {signatures.pp2Date && (
                    <span className="text-[10px] text-slate-500 block mb-3 font-mono">Tarikh: {signatures.pp2Date}</span>
                  )}
                  {activeRole === "PP2" && (
                    <button 
                      onClick={() => { setSignRole("pp2"); setIsSignOpen(true); }}
                      className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-lg text-xs transition"
                    >
                      {signatures.pp2 ? "Kemas Kini" : "Tandatangan"}
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}

          {}
          {currentTab === "telemetry" && (
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 text-slate-200 shadow-xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                <div>
                  <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                    <span className="h-3 w-3 rounded-full bg-sky-500 animate-pulse"></span>
                    Simulasi Tele-Bot Telegram SMK Bandau
                  </h2>
                  <p className="text-xs text-slate-400">Notifikasi dihantar secara automatik kepada mentor sekiranya guru menghantar borang.</p>
                </div>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
                {teleMessages.map(msg => (
                  <div key={msg.id} className="p-3.5 bg-slate-800/80 rounded-xl border border-slate-800 hover:border-slate-700 transition flex items-start gap-3">
                    <span className="text-[10px] text-slate-500 font-bold tracking-wider pt-0.5 whitespace-nowrap font-mono">{msg.timestamp}</span>
                    <p className="text-xs text-slate-300 leading-relaxed font-sans">{msg.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

        </main>
      </div>

      {/* FOOTER */}
      <footer className="bg-white border-t border-slate-200 mt-auto py-6">
        <div className="max-w-[1600px] mx-auto px-4 text-center text-xs text-slate-400 space-y-1">
          <p>&copy; 2026 e-Keberhasilan SMK Bandau (Inovasi Digital Sabah).</p>
          <p>Disokong oleh Google Firebase Real-time Cloud Datastore.</p>
        </div>
      </footer>

      {}
      {isSignOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-100 space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">
                Lakarkan Tandatangan ({signRole.toUpperCase()})
              </h3>
              <button onClick={() => setIsSignOpen(false)} className="text-slate-400 hover:text-slate-600 font-bold text-xs">Tutup</button>
            </div>

            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl overflow-hidden relative">
              <canvas
                ref={canvasRef}
                width={380}
                height={200}
                className="w-full h-48 bg-white cursor-crosshair touch-none"
                onMouseDown={startDrawing}
                onMouseMove={draw}
                onMouseUp={stopDrawing}
                onMouseLeave={stopDrawing}
                onTouchStart={startDrawing}
                onTouchMove={draw}
                onTouchEnd={stopDrawing}
              />
            </div>

            <div className="flex justify-between gap-3 pt-2">
              <button onClick={clearCanvas} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold py-2 px-4 rounded-lg text-xs transition">
                Padam
              </button>
              <button onClick={saveSignature} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-5 rounded-lg text-xs transition">
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TEACHER EDIT PROFILE MODAL */}
      {isEditProfileOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-100 space-y-4 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide">Edit Profil Saya</h3>
              <button onClick={() => setIsEditProfileOpen(false)} className="text-slate-400 hover:text-slate-600 font-semibold text-xs">Tutup</button>
            </div>

            <form onSubmit={saveProfileChanges} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-600 mb-1">Nama Penuh:</label>
                <input 
                  type="text" 
                  className="w-full border border-slate-200 rounded-lg p-2 font-medium"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">No KP:</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-200 rounded-lg p-2 font-mono"
                    value={editIC}
                    onChange={(e) => setEditIC(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Gred Jawatan:</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-200 rounded-lg p-2 font-mono"
                    value={editGrade}
                    onChange={(e) => setEditGrade(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">Jawatan:</label>
                  <input 
                    type="text" 
                    className="w-full border border-slate-200 rounded-lg p-2"
                    value={editPosition}
                    onChange={(e) => setEditPosition(e.target.value)}
                    required
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">E-mel:</label>
                  <input 
                    type="email" 
                    className="w-full border border-slate-200 rounded-lg p-2 font-mono"
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-600 mb-1">Jabatan:</label>
                <select 
                  className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
                  value={editDept}
                  onChange={(e) => setEditDept(e.target.value)}
                >
                  {departments.map((dept, index) => (
                    <option key={index} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">PP1 Mentor:</label>
                  <select 
                    className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
                    value={editPP1}
                    onChange={(e) => setEditPP1(e.target.value)}
                  >
                    {mentors.map((m) => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 mb-1">PP2 Mentor:</label>
                  <select 
                    className="w-full border border-slate-200 rounded-lg p-2 bg-white text-slate-800"
                    value={editPP2}
                    onChange={(e) => setEditPP2(e.target.value)}
                  >
                    {mentors.map((m) => (
                      <option key={m.id} value={m.name}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex gap-2 pt-4 border-t">
                <button type="button" onClick={() => setIsEditProfileOpen(false)} className="w-1/2 bg-slate-100 text-slate-700 py-2 px-4 rounded-lg font-bold">
                  Batal
                </button>
                <button type="submit" className="w-1/2 bg-teal-600 text-white py-2 px-4 rounded-lg font-bold shadow-md hover:bg-teal-700 transition">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {}
      {isAdminPanelOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-100 space-y-5 overflow-y-auto max-h-[90vh]">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase flex items-center gap-1.5">
                <Icon name="Settings" className="w-5 h-5 text-rose-600" />
                Urus Senarai Pilihan Grid (Dropdown Admin)
              </h3>
              <button onClick={() => setIsAdminPanelOpen(false)} className="text-slate-400 hover:text-slate-600 font-semibold text-xs">Tutup</button>
            </div>

            <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl text-xs text-rose-950 leading-relaxed">
              <strong>Info Penting:</strong> Sebagai Admin / Web-Developer, sebarang data baru yang ditambah di sini akan serta-merta muncul sebagai pilihan dropdown pada helaian pengisian grid guru!
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              
              {/* INTERACTIVE ADD PANEL */}
              <div className="border border-slate-200 p-4 rounded-xl space-y-4">
                <h4 className="font-bold text-slate-700 uppercase border-b pb-1 font-sans">Tambah Data Dropdown</h4>
                
                <div className="space-y-3">
                  <div>
                    <label className="block text-slate-600 font-bold mb-1">Pilih Kategori Dropdown:</label>
                    <select 
                      className="w-full border rounded p-2 bg-slate-50 text-slate-800 font-sans"
                      value={adminAddCategory}
                      onChange={(e) => setAdminAddCategory(e.target.value)}
                    >
                      <option value="classes">Senarai Kelas</option>
                      <option value="subjects">Senarai Subjek / Bidang</option>
                      <option value="inovasi">Senarai Jenis Inovasi</option>
                      <option value="hem">Senarai Tugas Khas HEM</option>
                      <option value="koko">Senarai Sukan/Kelab Kokurikulum</option>
                      <option value="levels">Senarai Peringkat (PBD/Kokurikulum/Sumbangan)</option>
                      <option value="contributions">Senarai Jenis Sumbangan Luar</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-bold mb-1">Masukkan Nilai Baru:</label>
                    <input 
                      type="text"
                      className="w-full border rounded p-2 text-slate-800 font-medium"
                      placeholder="Contoh: 3 Stanford, Kadet Remaja Sekolah, Penyelaras SPBT, dll..."
                      value={adminAddText}
                      onChange={(e) => setAdminAddText(e.target.value)}
                    />
                  </div>

                  <button 
                    onClick={handleAddAdminCustomData}
                    className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 rounded-lg transition"
                  >
                    Simpan &amp; Kemas Kini Pilihan
                  </button>
                </div>
              </div>

              {/* LIST VIEWER */}
              <div className="border border-slate-200 p-4 rounded-xl space-y-3">
                <h4 className="font-bold text-slate-700 uppercase border-b pb-1 font-sans">Review &amp; Padam Data Dropdown</h4>
                
                <div className="space-y-2 max-h-60 overflow-y-auto pr-1 font-semibold">
                  {adminAddCategory === "classes" && adminClasses.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (Kelas)</span>
                      <button onClick={() => { setAdminClasses(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                  {adminAddCategory === "subjects" && adminSubjects.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (Subjek)</span>
                      <button onClick={() => { setAdminSubjects(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                  {adminAddCategory === "inovasi" && adminInovasiTypes.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (Inovasi)</span>
                      <button onClick={() => { setAdminInovasiTypes(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                  {adminAddCategory === "hem" && adminHemTasks.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (HEM)</span>
                      <button onClick={() => { setAdminHemTasks(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                  {adminAddCategory === "koko" && adminKokoUnits.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (Kokurikulum)</span>
                      <button onClick={() => { setAdminKokoUnits(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                  {adminAddCategory === "levels" && adminLevels.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (Peringkat)</span>
                      <button onClick={() => { setAdminLevels(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                  {adminAddCategory === "contributions" && adminContributions.map((item, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded border text-slate-700">
                      <span>{item} (Sumbangan)</span>
                      <button onClick={() => { setAdminContributions(p => p.filter((_, i) => i !== idx)); triggerToast("Pilihan dipadam"); }} className="text-rose-500 hover:text-rose-600">×</button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* SEPARATE DIRECT SYSTEM PARAMETER MANAGEMENT */}
            <div className="border border-slate-200 p-4 rounded-xl text-xs space-y-4">
              <h4 className="font-bold text-slate-700 uppercase border-b pb-1 font-sans">Urus Struktur Organisasi Sekolah</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="font-bold text-slate-600 font-sans">Urus Jabatan Sekolah:</label>
                  <form onSubmit={handleAddDept} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Nama Jabatan" 
                      className="flex-1 border rounded p-1 text-xs focus:bg-white"
                      value={newDeptInput}
                      onChange={(e) => setNewDeptInput(e.target.value)}
                    />
                    <button type="submit" className="bg-slate-900 text-white px-2 py-1 rounded font-bold hover:bg-slate-800">
                      Tambah
                    </button>
                  </form>
                  <div className="space-y-1 max-h-24 overflow-y-auto border p-1 rounded bg-slate-50 font-mono">
                    {departments.map((dept, index) => (
                      <div key={index} className="flex justify-between items-center p-1 border-b text-[11px]">
                        <span>{dept}</span>
                        <button onClick={() => setDepartments(prev => prev.filter((_, i) => i !== index))} className="text-rose-600 font-bold">×</button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="font-bold text-slate-600 font-sans">Urus Nama Pegawai Penilai (PP1/PP2):</label>
                  <form onSubmit={handleAddMentor} className="flex gap-2">
                    <input 
                      type="text" 
                      placeholder="Nama Mentor" 
                      className="flex-1 border rounded p-1 text-xs focus:bg-white"
                      value={newMentorInput}
                      onChange={(e) => setNewMentorInput(e.target.value)}
                    />
                    <button type="submit" className="bg-slate-900 text-white px-2 py-1 rounded font-bold hover:bg-slate-800">
                      Tambah
                    </button>
                  </form>
                  <div className="space-y-1 max-h-24 overflow-y-auto border p-1 rounded bg-slate-50 font-mono">
                    {mentors.map((m) => (
                      <div key={m.id} className="flex justify-between items-center p-1 border-b text-[11px]">
                        <span className="truncate">{m.name}</span>
                        <button onClick={() => setMentors(prev => prev.filter((item) => item.id !== m.id))} className="text-rose-600 font-bold">×</button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end border-t pt-3">
              <button 
                onClick={() => {
                  setIsAdminPanelOpen(false);
                  saveStateToCloud(null, null, null, null, null, null);
                }}
                className="bg-rose-600 hover:bg-rose-700 text-white font-bold py-2 px-5 rounded-lg text-xs transition"
              >
                Tutup &amp; Simpan Konfigurasi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EVIDENCE UPLOAD WORKSPACE */}
      {evidenceModalOpen && evidenceTarget && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5">
                <Icon name="Upload" className="w-5 h-5 text-indigo-600" />
                Urus Dokumen Evidence
              </h3>
              <button onClick={() => setEvidenceModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-semibold text-xs">
                Tutup
              </button>
            </div>

            <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-1 text-xs">
              <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider font-sans">Sasaran Aktif</span>
              <p className="text-slate-700 leading-relaxed font-semibold">{evidenceTarget.description}</p>
            </div>

            {selectedTeacher.status === "Draft" && activeRole === "Teacher" && (
              <div className="space-y-2 text-xs">
                <span className="block font-bold text-slate-600 uppercase font-sans">Muat Naik Fail Baru</span>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:bg-slate-50 transition cursor-pointer relative">
                  <input 
                    type="file" 
                    className="absolute inset-0 opacity-0 cursor-pointer" 
                    accept=".pdf,.jpg,.png,.jpeg,.docx"
                    onChange={handleSimulateAddEvidence}
                  />
                  <Icon name="Upload" className="w-8 h-8 text-indigo-400 mx-auto mb-2" />
                  <p className="font-bold text-slate-700 font-sans">Pilih Fail Evidence</p>
                  <p className="text-[10px] text-slate-400 mt-1 font-mono">Format Sokongan: PDF, JPG, PNG, DOCX</p>
                </div>
              </div>
            )}

            <div className="space-y-2 text-xs">
              <span className="block font-bold text-slate-600 uppercase font-sans">Senarai Fail Dimuat Naik</span>
              <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                {(evidenceTarget.evidenceFiles || []).length === 0 ? (
                  <p className="text-slate-400 italic text-center py-4">Tiada bahan bukti dimuat naik lagi.</p>
                ) : (
                  (evidenceTarget.evidenceFiles || []).map((file, i) => (
                    <div key={i} className="bg-slate-50 border rounded-lg p-2.5 flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded text-[9px] font-bold uppercase ${
                          file.name.endsWith(".pdf") ? "bg-red-100 text-red-700" :
                          file.name.endsWith(".jpg") || file.name.endsWith(".png") ? "bg-emerald-100 text-emerald-700" :
                          "bg-blue-100 text-blue-700"
                        }`}>
                          {file.name.split('.').pop()}
                        </span>
                        <div>
                          <p className="font-semibold text-slate-800 truncate max-w-[180px]">{file.name}</p>
                          <span className="text-[10px] text-slate-400 font-mono">{file.size} • {file.uploadedAt}</span>
                        </div>
                      </div>
                      {selectedTeacher.status === "Draft" && activeRole === "Teacher" && (
                        <button 
                          onClick={() => handleDeleteEvidence(file.name)}
                          className="text-rose-500 hover:text-rose-600 p-1"
                        >
                          <Icon name="Trash2" className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            <button 
              onClick={() => setEvidenceModalOpen(false)}
              className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs transition active:scale-95"
            >
              Tutup
            </button>
          </div>
        </div>
      )}

      {/* INTERACTIVE VALUE ADJUSTMENT SCREEN */}
      {evalModalOpen && evalTarget && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-5">
            <div className="flex justify-between items-center border-b pb-3">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                <Icon name="Activity" className="w-5 h-5 text-indigo-600" />
                Urus {evalType === "mid" ? "Penilaian Pertama" : "Penilaian Akhir"}
              </h3>
              <button onClick={() => setEvalModalOpen(false)} className="text-slate-400 hover:text-slate-600 font-semibold text-xs">
                Tutup
              </button>
            </div>

            <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-xl space-y-1 text-xs">
              <span className="text-[10px] uppercase font-bold text-indigo-600 tracking-wider font-sans">KPI Sasaran</span>
              <p className="text-slate-700 leading-relaxed font-semibold">{evalTarget.description}</p>
              <p className="text-slate-400 text-[10px]">Sasaran KPI: <strong className="text-slate-800">{evalTarget.targetValue}</strong></p>
            </div>

            <div className="space-y-3 text-xs">
              <label className="block font-bold text-slate-600 uppercase font-sans">
                Pencapaian Semasa / Nilai Perolehan
              </label>
              
              <div className="flex items-center justify-between gap-4 bg-slate-50 border rounded-xl p-3">
                <button
                  onClick={() => setEvalTempCount(prev => Math.max(0, prev - 1))}
                  className="bg-white hover:bg-slate-100 border text-slate-700 font-extrabold h-10 w-10 rounded-lg text-lg flex items-center justify-center shadow-sm"
                >
                  -
                </button>
                <div className="text-center font-mono">
                  <input 
                    type="number"
                    className="w-20 bg-transparent text-center text-xl font-black text-slate-800 focus:outline-none"
                    value={evalTempCount}
                    onChange={(e) => setEvalTempCount(parseFloat(e.target.value) || 0)}
                  />
                  <span className="text-[10px] text-slate-400 block mt-0.5 font-sans">Edit Nilai</span>
                </div>
                <button
                  onClick={() => setEvalTempCount(prev => prev + 1)}
                  className="bg-white hover:bg-slate-100 border text-slate-700 font-extrabold h-10 w-10 rounded-lg text-lg flex items-center justify-center shadow-sm"
                >
                  +
                </button>
              </div>
            </div>

            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3 text-xs">
              <div className="flex justify-between items-center text-xs border-b border-slate-800 pb-2">
                <span className="text-slate-400 font-medium font-sans">Formula Pengiraan KPM</span>
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              
              <div className="grid grid-cols-2 gap-4 text-center font-mono">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5 font-sans">Kiraan Peratus</span>
                  <p className="text-base font-black text-white">
                    {evalTempCount} / {evalTarget.targetValue} = <span className="text-emerald-400">
                      {evalTarget.targetValue > 0 ? ((evalTempCount / evalTarget.targetValue) * 100).toFixed(1) : 0}%
                    </span>
                  </p>
                </div>

                <div className="border-l border-slate-800">
                  <span className="text-[10px] text-slate-400 uppercase tracking-wider block mb-0.5 font-bold font-sans">Skor Diperoleh</span>
                  <p className="text-base font-black text-white">
                    Skor = <span className="text-teal-400">
                      {evalTarget.targetValue > 0 
                        ? Math.min(5, Math.max(0, Math.round((evalTempCount / evalTarget.targetValue) * 5))) 
                        : 0}
                    </span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button onClick={() => setEvalModalOpen(false)} className="w-1/2 bg-slate-100 text-slate-700 font-bold py-2.5 rounded-xl text-xs">
                Batal
              </button>
              <button onClick={handleSaveEvalCount} className="w-1/2 bg-teal-600 hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-md">
                Sahkan &amp; Simpan
              </button>
            </div>
          </div>
        </div>
      )}

      {}
      {isPdfPreviewOpen && pdfPreviewTeacher && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-4xl w-full p-8 shadow-2xl border border-slate-300 space-y-6 my-8 print:p-0 print:shadow-none print:border-none">
            
            {/* PREVIEW TOOLBAR */}
            <div className="flex flex-wrap justify-between items-center gap-4 border-b pb-4 print:hidden text-xs">
              <div>
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wide flex items-center gap-1.5 font-sans">
                  <Icon name="Printer" className="w-5 h-5 text-teal-600" />
                  Pratonton Dokumen PBPPP KPM
                </h3>
                <p className="text-[11px] text-slate-500">SMK Bandau Sabah Sesi Akademik 2026/2027</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    triggerToast("Borang PBPPP Keberhasilan sedang dimuat turun...", "success");
                  }}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-lg text-[11px] flex items-center gap-1 transition"
                >
                  <Icon name="Download" className="w-3.5 h-3.5" />
                  Muat Turun PDF
                </button>
                <button
                  onClick={() => window.print()}
                  className="bg-teal-600 hover:bg-teal-700 text-white font-bold px-4 py-1.5 rounded-lg text-[11px] flex items-center gap-1 transition shadow-sm"
                >
                  <Icon name="Printer" className="w-3.5 h-3.5" />
                  Cetak Dokumen
                </button>
                <button
                  onClick={() => setIsPdfPreviewOpen(false)}
                  className="text-slate-400 hover:text-slate-600 font-bold text-[11px] px-2"
                >
                  Tutup
                </button>
              </div>
            </div>

            {/* PRINT CONTAINER */}
            <div className="bg-white border-4 border-slate-800 p-8 space-y-6 relative overflow-hidden font-serif select-none">
              
              {/* WATERMARK */}
              <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
                <svg viewBox="0 0 100 100" className="w-96 h-96" fill="currentColor">
                  <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="2" fill="none" />
                  <text x="50" y="55" textAnchor="middle" fontSize="12" fontWeight="bold">SMK BANDAU</text>
                </svg>
              </div>

              {/* REPORT HEADER */}
              <div className="text-center space-y-1.5 border-b-2 border-slate-800 pb-4">
                <h4 className="text-sm font-bold tracking-wider uppercase">KEMENTERIAN PENDIDIKAN MALAYSIA</h4>
                <h5 className="text-xs font-bold uppercase">PENILAIAN BERSEPADU PEGAWAI PERKHIDMATAN PENDIDIKAN</h5>
                <h3 className="text-base font-black uppercase tracking-widest pt-2 font-sans text-slate-800">BORANG KEBERHASILAN TAHUN 2026</h3>
              </div>

              {/* GURU PROFILE INFORMATION */}
              <div className="grid grid-cols-2 gap-4 text-xs pt-2">
                <div className="space-y-1">
                  <p><strong>NAMA PYD:</strong> <span className="uppercase">{pdfPreviewTeacher.fullName}</span></p>
                  <p><strong>NO. KAD PENGENALAN:</strong> {pdfPreviewTeacher.icNumber}</p>
                  <p><strong>GRED JAWATAN:</strong> {pdfPreviewTeacher.grade}</p>
                </div>
                <div className="space-y-1 text-right">
                  <p><strong>JAWATAN:</strong> {pdfPreviewTeacher.position}</p>
                  <p><strong>TEMPAT BERTUGAS:</strong> SMK BANDAU</p>
                </div>
              </div>

              {/* DYNAMIC PBPPP TABLE PREVIEW */}
              <div className="pt-4 space-y-3">
                <table className="w-full text-left border-collapse text-[9px] border border-slate-800">
                  <thead>
                    <tr className="border-b border-slate-800 bg-slate-50 text-center font-bold font-sans">
                      <th className="py-2 px-1 border w-[15%]">AKAUNTABILITI</th>
                      <th className="py-2 px-1 border w-[40%]">SASARAN KEBERHASILAN</th>
                      <th className="py-2 px-1 border w-[10%]">P1 N</th>
                      <th className="py-2 px-1 border w-[10%]">P1 (%)</th>
                      <th className="py-2 px-1 border w-[10%]">P2 N</th>
                      <th className="py-2 px-1 border w-[10%]">P2 (%)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 text-slate-700 font-sans">
                    {pbpppRows.map((t, index) => (
                      <tr key={t.id}>
                        <td className="py-2 px-1 border font-bold text-center text-[8px]">{t.displayCat}</td>
                        <td className="py-2 px-2 border leading-relaxed">{t.description}</td>
                        <td className="py-2 px-1 border text-center font-mono">{t.midAchievement || 0}</td>
                        <td className="py-2 px-1 border text-center font-mono font-bold">{t.midScore || 0}%</td>
                        <td className="py-2 px-1 border text-center font-mono">{t.finalAchievement || 0}</td>
                        <td className="py-2 px-1 border text-center font-mono font-bold">{t.finalScore || 0}%</td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 font-bold text-[9px]">
                      <td colSpan={2} className="py-2 px-2 border text-right">PURATA PENCAPAIAN PBD/PEPERIKSAAN</td>
                      <td colSpan={2} className="py-2 px-1 border text-center font-mono">{avgMidScore}%</td>
                      <td colSpan={2} className="py-2 px-1 border text-center font-mono">{avgFinalScore}%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* FOOTER COMMENT AREA */}
              <div className="pt-4 grid grid-cols-2 gap-6 text-xs border-t border-slate-300">
                <div className="space-y-2">
                  <h5 className="font-bold uppercase font-sans">ULASAN PEGAWAI PENILAI 1 (PP1)</h5>
                  <p className="italic bg-slate-50 p-2.5 rounded border border-slate-200 min-h-[60px]">
                    {pp1Comment || "Ulasan sedia dilampir secara berperingkat."}
                  </p>
                </div>
                <div className="space-y-2">
                  <h5 className="font-bold uppercase font-sans">ULASAN PEGAWAI PENILAI 2 (PP2)</h5>
                  <p className="italic bg-slate-50 p-2.5 rounded border border-slate-200 min-h-[60px]">
                    {pp2Comment || "Ulasan sedia dilampir secara berperingkat."}
                  </p>
                </div>
              </div>

              {/* SECURITY SIGN-OFF GRID */}
              <div className="pt-6 grid grid-cols-3 gap-4 text-[9px] text-center font-sans">
                <div className="space-y-2 flex flex-col items-center justify-end">
                  <div className="h-12 w-32 border-b border-slate-400 flex items-center justify-center overflow-hidden bg-slate-50">
                    {signatures.teacher ? <img src={signatures.teacher} alt="Teacher Sig" className="max-h-full" /> : <span className="text-[8px] text-slate-300 italic">Belum Ditandatangan</span>}
                  </div>
                  <p className="font-bold uppercase">Pegawai Yang Dinilai (PYD)</p>
                </div>

                <div className="space-y-2 flex flex-col items-center justify-end">
                  <div className="h-12 w-32 border-b border-slate-400 flex items-center justify-center overflow-hidden bg-slate-50">
                    {signatures.pp1 ? <img src={signatures.pp1} alt="PP1 Sig" className="max-h-full" /> : <span className="text-[8px] text-slate-300 italic">Belum Ditandatangan</span>}
                  </div>
                  <p className="font-bold uppercase">Pegawai Penilai 1 (PP1)</p>
                </div>

                <div className="space-y-2 flex flex-col items-center justify-end">
                  <div className="h-12 w-32 border-b border-slate-400 flex items-center justify-center overflow-hidden bg-slate-50">
                    {signatures.pp2 ? <img src={signatures.pp2} alt="PP2 Sig" className="max-h-full" /> : <span className="text-[8px] text-slate-300 italic">Belum Ditandatangan</span>}
                  </div>
                  <p className="font-bold uppercase">Pegawai Penilai 2 (PP2)</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* TOAST ALERTS */}
      {toast && (
        <div className="fixed bottom-4 right-4 z-50 max-w-sm w-full bg-slate-900 text-white rounded-xl shadow-2xl border border-slate-800 p-4 animate-bounce flex items-center gap-3">
          <div className={`p-1.5 rounded-full ${toast.type === "success" ? "bg-emerald-500/20 text-emerald-400" : "bg-rose-500/20 text-rose-400"}`}>
            <Icon name="CheckCircle" className="w-5 h-5" />
          </div>
          <span className="text-xs font-semibold">{toast.text}</span>
        </div>
      )}

    </div>
  );
}