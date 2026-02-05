// Importar Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.0/firebase-storage.js";

// Configuración de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyAEoR603AQYwpl2aAraQ2my7CvaB0Wlm3M",
  authDomain: "iluminacioncr-daed8.firebaseapp.com",
  projectId: "iluminacioncr-daed8",
  storageBucket: "iluminacioncr-daed8.firebasestorage.app",
  messagingSenderId: "284550723180",
  appId: "1:284550723180:web:7575271218da8951e94a49",
  measurementId: "G-MD7BL30VDQ"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Exportar servicios
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export default app;
