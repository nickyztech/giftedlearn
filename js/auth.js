console.log("AUTH FILE LOADED");
import { auth } from "./firebase.js";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword
}

from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
doc,
setDoc,
updateDoc
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { db }
from "./firebase.js";
const registerBtn =
document.getElementById("registerBtn");

const loginBtn =
document.getElementById("loginBtn");

if(registerBtn){

registerBtn.addEventListener("click", async ()=>{

const username =
document.getElementById("username").value;

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try{

const userCredential =
await createUserWithEmailAndPassword(
auth,
email,
password
);

await setDoc(
doc(db,"users",userCredential.user.uid),
{
username: username,
email: email
}
);

alert("Account created!");

window.location="login.html";

}catch(error){

alert(error.message);

}

});

}

if(loginBtn){

loginBtn.addEventListener("click", async ()=>{

const email =
document.getElementById("email").value;

const password =
document.getElementById("password").value;

try{

const userCredential =
await signInWithEmailAndPassword(
  auth,
  email,
  password
);

try {

  await updateDoc(
    doc(db,"users",userCredential.user.uid),
    {
     status:"online",
lastSeen:null
    }
  );

  console.log("Status updated");

} catch(error) {

  console.error("Status Error:", error);

}

window.location = "dashboard.html";

}catch(error){

alert(error.message);

}

});

}