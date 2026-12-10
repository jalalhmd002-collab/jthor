// Firebase Initialization, Auth & Firestore Real-Time Sync Helpers
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  deleteDoc,
  query,
  where,
  writeBatch,
  onSnapshot,
  increment
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';
import {
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

const firebaseConfig = {
  apiKey: "AIzaSyC4sHctgOk35vxHQEF6m9PqYhJl8Rkoh5M",
  authDomain: "jothoor-fdca2.firebaseapp.com",
  projectId: "jothoor-fdca2",
  storageBucket: "jothoor-fdca2.firebasestorage.app",
  messagingSenderId: "1042259623491",
  appId: "1:1042259623491:web:ed74e26be37774b33a1ef6"
};

try {
  const app = initializeApp(firebaseConfig);
  const db = getFirestore(app);
  const auth = getAuth(app);

  window.JothoorFirebase = {
    ready: true,
    db,
    auth,
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    deleteDoc,
    query,
    where,
    writeBatch,
    onSnapshot,
    increment,
    signInWithEmailAndPassword,
    signOut,
    onAuthStateChanged
  };
  window.dispatchEvent(new CustomEvent('jothoor-firebase-ready'));
} catch (err) {
  console.warn('Firebase init skipped:', err);
}

// Firestore Real-Time Sync Helpers
let firebaseSyncStarted = false;

async function fsSaveDoc(colName, id, data) {
  const fb = window.JothoorFirebase;
  if (!fb || !fb.ready) return;
  try {
    await fb.setDoc(fb.doc(fb.db, colName, id), data);
  } catch (e) {
    console.warn('Firestore save failed:', colName, id, e);
  }
}

async function fsDeleteDoc(colName, id) {
  const fb = window.JothoorFirebase;
  if (!fb || !fb.ready) return;
  try {
    await fb.deleteDoc(fb.doc(fb.db, colName, id));
  } catch (e) {
    console.warn('Firestore delete failed:', colName, id, e);
  }
}

function initFirebaseSync() {
  const fb = window.JothoorFirebase;
  if (!fb || !fb.ready || firebaseSyncStarted) return;
  firebaseSyncStarted = true;

  // 1. Auth state listener
  fb.onAuthStateChanged(fb.auth, (user) => {
    if (user) {
      isAdminMode = true;
      syncAdminVisibility();
      renderAll();
    }
  });

  // Sync admin password setting if stored in Firestore
  fb.onSnapshot(fb.doc(fb.db, 'settings', 'admin_auth'), (docSnap) => {
    if (docSnap.exists() && docSnap.data().password) {
      adminPassword = String(docSnap.data().password);
      try {
        localStorage.setItem('jothoor_admin_pass_v1', adminPassword);
      } catch (e) {}
    }
  }, () => {});

  // 3. Real-time attachments sync
  fb.onSnapshot(fb.collection(fb.db, 'attachments'), (snap) => {
    if (!snap.empty) {
      attachments = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      saveData();
      populateAttachmentFilters();
      renderAttachmentsView();
      renderStats();
    }
  }, () => {});

  // 4. Real-time events sync
  fb.onSnapshot(fb.collection(fb.db, 'events'), (snap) => {
    if (!snap.empty) {
      milestones = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      saveData();
      renderMilestones();
    }
  }, () => {});

  // 5. Real-time registered_students sync
  fb.onSnapshot(fb.collection(fb.db, 'registered_students'), (snap) => {
    registeredStudents = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    if (verifiedStudent) {
      const fresh = registeredStudents.find(s => normalizeStudentId(s.idNumber) === normalizeStudentId(verifiedStudent.idNumber));
      if (fresh) {
        verifiedStudent.name = fresh.name || verifiedStudent.name;
        verifiedStudent.grade = fresh.grade || verifiedStudent.grade;
      }
    }
    saveData();
    updateStudentsCountBadge();
    renderRegisteredStudentsList();
    renderStudentStarGamification();
    if (activeAttendanceExamId) renderExamAttendanceModal();
  }, () => {});

  // 6. Real-time registered_teachers sync
  fb.onSnapshot(fb.collection(fb.db, 'registered_teachers'), (snap) => {
    registeredTeachers = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    saveData();
    updateStudentsCountBadge();
    renderRegisteredTeachersList();
  }, () => {});

  // 7. Real-time exam_attendance sync
  fb.onSnapshot(fb.collection(fb.db, 'exam_attendance'), (snap) => {
    examAttendanceLogs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
    saveData();
    if (activeAttendanceExamId) renderExamAttendanceModal();
    if (!document.getElementById('attachmentsModal').classList.contains('hidden')) {
      renderAttachmentsView();
    }
  }, () => {});

  // 8. Real-time stats/visitors sync + once-per-session increment
  const statsRef = fb.doc(fb.db, 'stats', 'visitors');
  try {
    if (!sessionStorage.getItem('jothoor_fb_visited_v1')) {
      sessionStorage.setItem('jothoor_fb_visited_v1', '1');
      fb.setDoc(statsRef, { count: fb.increment(1) }, { merge: true }).catch(() => {});
    }
  } catch (e) {}

  fb.onSnapshot(statsRef, (docSnap) => {
    if (docSnap.exists()) {
      const data = docSnap.data();
      if (typeof data.count === 'number') {
        visitorCount = data.count;
        renderStats();
      }
    }
  }, () => {});
}

window.addEventListener('jothoor-firebase-ready', initFirebaseSync);

window.fsSaveDoc = fsSaveDoc;
window.fsDeleteDoc = fsDeleteDoc;
window.initFirebaseSync = initFirebaseSync;

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initFirebaseSync);
} else {
  initFirebaseSync();
}
