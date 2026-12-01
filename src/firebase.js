import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: "AIzaSyD96cYCYVpTn__Pam1sXxsFZRPjha7_r50",
  authDomain: "kaos-793f8.firebaseapp.com",
  projectId: "kaos-793f8",
  storageBucket: "kaos-793f8.firebasestorage.app",
  messagingSenderId: "541132029253",
  appId: "1:541132029253:web:d8f3d9cf099efecc2d922c"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

export const loginComGoogle = async () => {
  const resultado = await signInWithPopup(auth, googleProvider);
  const token = await resultado.user.getIdToken();
  return { user: resultado.user, token };
};

export const logoutGoogle = async () => {
  await signOut(auth);
};