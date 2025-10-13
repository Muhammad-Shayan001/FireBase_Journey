

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyCARWKk2EkKQul8SxJUiC22Zl2MZzGerr0",
    authDomain: "login-page-7b9bc.firebaseapp.com",
    projectId: "login-page-7b9bc",
    storageBucket: "login-page-7b9bc.firebasestorage.app",
    messagingSenderId: "1044727774618",
    appId: "1:1044727774618:web:22f14f4ed0d96e991ece23",
    measurementId: "G-06BXM9YTP4"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const signupForm = document.getElementById("signup-form");

const loginForm = document.getElementById("login-form");
const welcomeMessage = document.getElementById('welcome-message');


const logoutButton = document.getElementById("logout-button");
const userInfoDiv = document.getElementById('user-info');
const authFormsDiv = document.getElementById('auth-forms');
signupForm.addEventListener('submit', (e) => {

    e.preventDefault()
    const email = document.getElementById("signup-email")?.value;
    const pasward = document.getElementById("signup-password")?.value;

    createUserWithEmailAndPassword(auth, email, pasward)
        .then((userCredential) => {
            const user = userCredential.user
            console.log(user)
            alert(`welcome to our website with email${user.email}`)
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;

            alert(errorMessage);
            console.error(errorMessage);


        })
})
loginForm.addEventListener('submit', (e) => {

    e.preventDefault()
    const email = document.getElementById("login-email")?.value;
    const password = document.getElementById("login-password")?.value;
    signInWithEmailAndPassword(auth, email, password)
        .then((userCredential) => {
            const user = userCredential.user
            console.log(user)
            alert(`welcome to our website with email${user.email}`)
        })
        .catch((error) => {
            const errorCode = error.code;
            const errorMessage = error.message;

            alert(errorMessage);
            console.log(errorMessage);


        })
    logoutButton.addEventListener("click", (e) => {
        e.preventDefault()
        signOut(auth)
            .then((userCredential) => {
                const user = userCredential.user
                console.log(user)
                alert(`welcome to our website with email${user.email}`)
            })

        alert(`You are sucessfully signout By email ${user.email} `)

    })
        .catch(error)
    console.log(error.message);



})
logoutBtn.addEventListener('click', () => {
    signOut(auth).then(() => {
        console.log('User signed out');
        alert('User Logout successfully !')
        // Sign-out successful.
    }).catch((error) => {
        console.error('Error during sign out:', error);
        alert(error.message);
    });
})
onAuthStateChanged(auth, (User) => {
   if (user) {
        // User is signed in
        welcomeMessage.textContent = `Welcome, ${user.email}`;
        userInfoDiv.style.display = 'block';
        authFormsDiv.style.display = 'none';
    }
    else {
        // User is signed out
        welcomeMessage.textContent = '';
        userInfoDiv.style.display = 'none';
        authFormsDiv.style.display = 'block';
    }
})
