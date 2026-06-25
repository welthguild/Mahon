import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeFirestore, collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase App
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

// Initialize Firestore with custom database ID
export const db = initializeFirestore(app, {}, firebaseConfig.firestoreDatabaseId || '(default)');

export { collection, addDoc, updateDoc, doc, serverTimestamp };
