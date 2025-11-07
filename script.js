// === Ganti dengan konfigurasi dari Firebase Console ===
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, deleteDoc, doc } 
  from "https://www.gstatic.com/firebasejs/10.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Inisialisasi Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// Elemen HTML
const saveBtn = document.getElementById("saveBtn");
const noteInput = document.getElementById("noteInput");
const notesList = document.getElementById("notesList");

// Simpan catatan ke Firestore
saveBtn.addEventListener("click", async () => {
  const text = noteInput.value.trim();
  if (text) {
    await addDoc(collection(db, "notes"), { text });
    noteInput.value = "";
    loadNotes();
  }
});

// Ambil dan tampilkan catatan
async function loadNotes() {
  notesList.innerHTML = "";
  const querySnapshot = await getDocs(collection(db, "notes"));
  querySnapshot.forEach((docu) => {
    const div = document.createElement("div");
    div.className = "note";
    div.innerHTML = `
      <p>${docu.data().text}</p>
      <button onclick="deleteNote('${docu.id}')">Hapus</button>
    `;
    notesList.appendChild(div);
  });
}

// Hapus catatan
window.deleteNote = async (id) => {
  await deleteDoc(doc(db, "notes", id));
  loadNotes();
};

// Muat catatan saat halaman dibuka
loadNotes();