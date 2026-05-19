// js/listings.js
import { db, auth } from "./firebase-config.js";
import {
  collection, getDocs, getDoc, addDoc,
  doc, query, where, orderBy, limit
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// ── FETCH ALL LISTINGS (for listings page) ──────────
export async function getAllListings() {
  const q = query(
    collection(db, "properties"),
    where("status", "==", "active"),
    orderBy("createdAt", "desc")
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ── FETCH FEATURED (for homepage) ───────────────────
export async function getFeaturedListings() {
  const q = query(
    collection(db, "properties"),
    where("status", "==", "active"),
    orderBy("createdAt", "desc"),
    limit(6)
  );
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() }));
}

// ── FETCH SINGLE PROPERTY (for detail page) ─────────
export async function getProperty(propertyId) {
  const snap = await getDoc(doc(db, "properties", propertyId));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

// ── POST NEW LISTING ─────────────────────────────────
export async function postListing(data) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not logged in");
  return await addDoc(collection(db, "properties"), {
    ...data,
    ownerUid: user.uid,
    status: "pending",   // admin reviews before going "active"
    createdAt: new Date().toISOString()
  });
}

// ── SEND INQUIRY ─────────────────────────────────────
export async function sendInquiry(propertyId, ownerUid, message) {
  const user = auth.currentUser;
  return await addDoc(collection(db, "inquiries"), {
    propertyId, ownerUid, message,
    senderUid:  user?.uid,
    senderName: user?.displayName || "Anonymous",
    createdAt:  new Date().toISOString()
  });
}