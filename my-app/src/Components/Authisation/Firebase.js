import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBciAK30_1-Zpyzj1SyoiAfiIb-QIJ9brw",
  authDomain: "instagram-clone-webb.firebaseapp.com",
  projectId: "instagram-clone-webb",
  storageBucket: "instagram-clone-webb.appspot.com",
  messagingSenderId: "637458477134",
  appId: "1:637458477134:web:7ba3781b0b353a210e131f",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ CREATE AUTH
export const auth = getAuth(app);

// (optional)
export default app;
