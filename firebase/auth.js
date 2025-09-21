import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile
} from "firebase/auth";

import { auth } from "../firebase/firebaseConfig";

export function doCreateUserWithEmailAndPassword(email, password, userData) {
  return createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      
      return updateProfile(userCredential.user, {
        displayName: userData.fullName,
        photoURL: userData.bloodGroup || null
      }).then(() => {
        
        return { userCredential, userData };
      });
    });
}

export function doSignInWithEmailAndPassword(email, password) {
  return signInWithEmailAndPassword(auth, email, password);
}

const googleProvider = new GoogleAuthProvider();
export function doSignInWithGoogle() {
  return signInWithPopup(auth, googleProvider);
}

export function doSignOut() {
  return signOut(auth);
}