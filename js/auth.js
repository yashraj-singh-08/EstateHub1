// js/auth.js
import { auth, db } from "./firebase-config.js";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ── REGISTER ────────────────────────────────────────
export async function registerUser(name, email, password, phone, role) {
  const cred = await createUserWithEmailAndPassword(auth, email, password);

  // Save extra user info to Firestore "users" collection
  await setDoc(doc(db, "users", cred.user.uid), {
    name, email, phone, role,
    createdAt: new Date().toISOString(),
    savedProperties: []
  });
  return cred.user;
}

// ── LOGIN ────────────────────────────────────────────
export async function loginUser(email, password) {
  const cred = await signInWithEmailAndPassword(auth, email, password);
  return cred.user;
}

// ── LOGOUT ───────────────────────────────────────────
export async function logoutUser() {
  await signOut(auth);
  window.location.href = "estatehub-auth.html";
}

// ── AUTH GUARD: redirect if not logged in ────────────
// Call this at top of dashboard.html script
export function requireLogin() {
  onAuthStateChanged(auth, (user) => {
    if (!user) window.location.href = "estatehub-auth.html";
  });
}

// ── GET CURRENT USER ─────────────────────────────────
export function getCurrentUser() {
  return auth.currentUser;
}