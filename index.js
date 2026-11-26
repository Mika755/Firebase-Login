const email = document.getElementById("email");
const username = document.getElementById("username");
const password = document.getElementById("password");
const submitBtn = document.getElementById("submit-btn");
import {createUserWithEmailAndPassword, onAuthStateChanged} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";
import {auth, db} from "./firebase.js";
import {setDoc, getDoc, doc, serverTimestamp} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

let isSigningIn = false;

onAuthStateChanged(auth, async (currentUser)=> {
    if(!isSigningIn) {
        try {
         if (currentUser){
             window.location.replace("./home.html");
         }
        } catch (error) {
         console.log(error);
        }
    }
})

submitBtn.addEventListener("click", async ()=> {
    isSigningIn = true;
    try {
        const userDoc = await createUserWithEmailAndPassword(auth, email.value, password.value);
        const userRef = doc(db, "users", userDoc.user.uid);
        await setDoc(userRef, {
            email: email.value,
            username: username.value,
            created_at: serverTimestamp()
        })
        window.location.replace("./home.html");
    } catch (error) {
        console.log(error);
    }
    isSigningIn = false;
})