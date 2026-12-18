export { initializeApp } from 'firebase/app';
export { getAuth, initializeAuth, indexedDBLocalPersistence, browserLocalPersistence, onAuthStateChanged, GoogleAuthProvider, OAuthProvider, signInWithPopup, signInWithCredential, createUserWithEmailAndPassword, signInWithEmailAndPassword, sendPasswordResetEmail, signOut, deleteUser } from 'firebase/auth';
export { getFirestore, doc, getDocs, collection, writeBatch, deleteDoc, setDoc, getDoc } from 'firebase/firestore';
