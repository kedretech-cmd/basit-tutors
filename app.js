import { initializeApp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
import { getFirestore, collection, addDoc, getDocs, query, orderBy, deleteDoc, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const firebaseConfig={apiKey:"AIzaSyBBHvn7JMhggIKVfucY-wwDmbIq_0CXF5Y",authDomain:"abdux.tech",projectId:"basit-tutors",storageBucket:"basit-tutors.firebasestorage.app",messagingSenderId:"1080857010825",appId:"1:1080857010825:web:486f884062683ef20d5c58"};
const app=initializeApp(firebaseConfig);
export const auth=getAuth(app), db=getFirestore(app);
export const ADMIN_EMAILS=["kedretech@gmail.com","Abdulbasitabduyee16@gmail.com","abdulbasitsherefa16@gmail.com"];
export async function googleSignIn(){const r=await signInWithPopup(auth,new GoogleAuthProvider());await saveUser(r.user);return r.user}
export async function saveUser(u){try{await setDoc(doc(db,"users",u.uid),{name:u.displayName||"",email:u.email||"",photo:u.photoURL||"",lastLogin:serverTimestamp()},{merge:true})}catch(e){}}
export {signOut,onAuthStateChanged,collection,addDoc,getDocs,query,orderBy,deleteDoc,doc,setDoc,serverTimestamp};
export async function loadPosts(){try{const s=await getDocs(query(collection(db,"posts"),orderBy("createdAt","desc")));return s.docs.map(d=>({id:d.id,...d.data()}))}catch(e){return[]}}
