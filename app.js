// Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
  import { getAuth,
    createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  // For Firebase JS SDK v7.20.0 and later, measurementId is optional
  const firebaseConfig = {
    apiKey: "AIzaSyDos1T6jHYxRNDGMiLbgtYKTXeanGC6yGQ",
    authDomain: "my-first-project-29a98.firebaseapp.com",
    projectId: "my-first-project-29a98",
    storageBucket: "my-first-project-29a98.firebasestorage.app",
    messagingSenderId: "568843571334",
    appId: "1:568843571334:web:4d5d5100e7857e877c8107",
    measurementId: "G-CMGFR93NX5"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);
  const auth = getAuth(app);

let semail = document.querySelector("#semail");
let spass = document.querySelector("#spass");
let signupBtn = document.querySelector("#signup-btn");
let logoutBtn = document.querySelector(".logout-btn");
// console.log(logoutBtn);

if (signupBtn) {

    signupBtn.addEventListener("click",()=>{
    // console.log(semail.value,spass.value);
    

createUserWithEmailAndPassword(auth, semail.value, spass.value)
  .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    console.log("user==>",user);
    window.location.href = "dashboard.html"
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    // ..
    console.log("errorMessage==>",errorMessage);
    console.log("errorCode==>",errorCode);
    alert(errorMessage)
    
  });
  semail.value = "";
  spass.value = "";
})

}

if (logoutBtn) {
    
   logoutBtn.addEventListener("click",()=>{
    window.location.href = "index.html"
})


}







