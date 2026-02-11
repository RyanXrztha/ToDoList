const firebaseConfig = {
  apiKey: "AIzaSyDDtHYE1CjUUG-NxR0sb89_7Kh9uCJb5Xg",
  authDomain: "fir-bk-45741.firebaseapp.com",
  projectId: "fir-bk-45741",
  storageBucket: "fir-bk-45741.firebasestorage.app",
  messagingSenderId: "666523630852",
  appId: "1:666523630852:web:b28bbc2b0d4651498b2451"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Firestore reference
const db = firebase.firestore();
