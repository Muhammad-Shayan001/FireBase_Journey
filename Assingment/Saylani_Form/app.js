
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";

import { collection, addDoc ,getDocs,  } from "https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js";
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAanN8KscgWUXGGQwtxIVrXXcYmctPBB24",
  authDomain: "smit-form-446c9.firebaseapp.com",
  projectId: "smit-form-446c9",
  storageBucket: "smit-form-446c9.firebasestorage.app",
  messagingSenderId: "949028298355",
  appId: "1:949028298355:web:b09aeb435e92f236af1406",
  measurementId: "G-TJFCHHVCQC"
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);



const admissionForm = document.getElementById('admissionForm');
const submitBtn = document.getElementById('submitBtn');
const loadingDiv = document.getElementById('loading');
const successMessageDiv = document.getElementById('successMessage');

// 5. Add event listener for form submission
admissionForm.addEventListener('submit', (e) => {
    e.preventDefault(); 


    const fullName = document.getElementById('fullName').value;
    const fatherName = document.getElementById('fatherName').value;
    const cnic = document.getElementById('cnic').value;
    const phone = document.getElementById('phone').value;
    const email = document.getElementById('email').value;
    const dob = document.getElementById('dob').value;
    const gender = document.getElementById('gender').value;
    const city = document.getElementById('city').value;
    const address = document.getElementById('address').value;
    const qualification = document.getElementById('qualification').value;
    const course = document.getElementById('course').value;



   
    

    

async function admission_Form(fullName , fatherName , cnic , phone , email , dob , gender , city , address , qualification , course){
 
    

try {
  const docRef = await addDoc(collection(db, "Students_Detials"),{
    fullName: fullName,
        fatherName: fatherName,
        cnic: cnic,
        phone: phone,
        email: email,
        dateOfBirth: dob,
        gender: gender,
        city: city,
        address: address,
        lastQualification: qualification,
        selectedCourse: course,
        submissionTimestamp: new Date().toISOString()
  });
  console.log("Document written with ID: ", docRef.id);
   displayAdmissionCard({
        fullName,
        fatherName,
        cnic,
        phone,
        email,
        dob,
        gender,
        city,
        address,
        qualification,
        course
      });
} catch (e) {
  console.error("Error adding document: ", e);
}
}
 admission_Form(fullName , fatherName , cnic , phone , email , dob , gender , city , address , qualification , course);
//  getItems()
 
})
// async function getItems() {
//   // const uniqueSet = new Set();

// const querySnapshot = await getDocs(collection(db,"Students_Detials"));
// querySnapshot.forEach((doc) => {
  
  
//   const data = doc.data()
// })}
function displayAdmissionCard(data) {
  document.getElementById('admissionCard').style.display = 'block';
  document.getElementById('cardFullName').innerText = data.fullName;
  document.getElementById('cardFatherName').innerText = data.fatherName;
  document.getElementById('cardCnic').innerText = data.cnic;
  document.getElementById('cardPhone').innerText = data.phone;
  document.getElementById('cardEmail').innerText = data.email;
  document.getElementById('cardDob').innerText = data.dob;
  document.getElementById('cardGender').innerText = data.gender;
  document.getElementById('cardCity').innerText = data.city;
  document.getElementById('cardAddress').innerText = data.address;
  document.getElementById('cardQualification').innerText = data.qualification;
  document.getElementById('cardCourse').innerText = data.course;
  console.log(data.fullName)

}

admissionForm.addEventListener('submit' , ()=>{
  admissionForm.style.display= 'none'
})