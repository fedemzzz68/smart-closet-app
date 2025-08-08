import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, connectAuthEmulator, Auth } from "firebase/auth";
import { getFirestore, connectFirestoreEmulator, Firestore } from "firebase/firestore";
import { getStorage, connectStorageEmulator, FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase only if config is valid
let app: FirebaseApp;
let auth: Auth | undefined;
let db: Firestore | undefined;
let storage: FirebaseStorage | undefined;

try {
  app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
  auth = getAuth(app);
  db = getFirestore(app);
  storage = getStorage(app);

  // Connect to emulators in development
  if (process.env.NODE_ENV === "development" && typeof window !== "undefined") {
    try {
      if (auth) connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });
      if (db) connectFirestoreEmulator(db, "localhost", 8080);
      if (storage) connectStorageEmulator(storage, "localhost", 9199);
    } catch (error) {
      console.log("Firebase emulators already connected or not available");
    }
  }
} catch (error) {
  console.warn("Firebase initialization failed. Using demo mode.", error);
  // Create mock app for build time
  app = {} as FirebaseApp;
  auth = undefined;
  db = undefined;
  storage = undefined;
}

export { auth, db, storage };
export default app;