/* =========================================================
   EPICO — Firebase Configuration
   Made with ❤️ by EpicoPlaysYT
   ========================================================= */
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyDVbdmI758o1lOWCNvb7V5GIWuO2B4EfJc",
  authDomain: "playsmods-20c5c.firebaseapp.com",
  databaseURL: "https://playsmods-20c5c-default-rtdb.firebaseio.com",
  projectId: "playsmods-20c5c",
  storageBucket: "playsmods-20c5c.firebasestorage.app",
  messagingSenderId: "598178385035",
  appId: "1:598178385035:web:e344c6ad6627113cb2988e",
  measurementId: "G-3MTXHG16TN"
};

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);
export const storage = getStorage(app);

/* ✅ Only this email gets admin privileges */
export const ADMIN_EMAIL = "epicoyt89@gmail.com";

/* ✅ All supported categories */
export const CATEGORIES = [
  { id: "skins",          name: "Skins",          icon: "🧑" },
  { id: "mods",           name: "Mods",           icon: "🔧" },
  { id: "addons",         name: "Addons",         icon: "🧩" },
  { id: "texture-packs",  name: "Texture Packs",  icon: "🎨" },
  { id: "maps",           name: "Maps",           icon: "🗺️" },
  { id: "capes",          name: "Capes",          icon: "🦸" },
  { id: "shaders",        name: "Shaders",        icon: "✨" },
  { id: "resource-packs", name: "Resource Packs", icon: "📦" },
  { id: "builds",         name: "Builds",         icon: "🏰" },
  { id: "wallpapers",     name: "Wallpapers",     icon: "🖼️" },
  { id: "other",          name: "Other",          icon: "🌟" }
];