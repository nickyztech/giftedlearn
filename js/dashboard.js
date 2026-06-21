const createGroupBtn =
document.getElementById("createGroup");
console.log("DASHBOARD JS LOADED");

import { db } from "./firebase.js";
import { auth } from "./firebase.js";

import {
signOut
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  doc,
  updateDoc,
  serverTimestamp,
  onSnapshot,
  query,
  orderBy
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const messagesDiv = document.getElementById("messages");
const groupList = document.getElementById("groupList");
const userList = document.getElementById("userList");
const logoutBtn =
document.getElementById("logoutBtn");

let currentGroup = "Mathematics";
let selectedUser = null;

import { onAuthStateChanged }
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

let currentUsername = "Unknown User";

onAuthStateChanged(auth, async (user) => {

  if (!user) {

  window.location.href =
    "login.html";

  return;
}

  const userDoc = await getDoc(
    doc(db, "users", user.uid)
  );

  if (userDoc.exists()) {

    currentUsername =
      userDoc.data().username;

    console.log(
      "Username Loaded:",
      currentUsername
    );

  }

});

/* SEND MESSAGE */

sendBtn.addEventListener("click", async () => {

  const text = messageInput.value.trim();

  if (!text) return;

  try {

    if (selectedUser) {

  await addDoc(
    collection(db, "privateMessages"),
    {
      sender: currentUsername,
      receiver: selectedUser,
      text: text,
      timestamp: serverTimestamp()
    }
  );

} else {

  await addDoc(
    collection(db, "messages"),
    {
      text: text,
      username: currentUsername,
      group: currentGroup,
      timestamp: serverTimestamp()
    }
  );

}

    messageInput.value = "";

  } catch (error) {
    console.error("Send Error:", error);
  }

});

/* LOAD MESSAGES */

const messagesQuery = query(
  collection(db, "messages"),
  orderBy("timestamp")
);

onSnapshot(messagesQuery, (snapshot) => {

  messagesDiv.innerHTML = "";

  snapshot.forEach((doc) => {

    const data = doc.data();

    if (!data.text) return;

if (data.group !== currentGroup) return;

const msg = document.createElement("div");

msg.textContent =
  (data.username || "Unknown") +
  ": " +
  data.text;

msg.style.padding = "10px";
msg.style.margin = "5px";
msg.style.borderRadius = "8px";
msg.style.maxWidth = "70%";

if(data.username === currentUsername){

  msg.style.background = "#dcf8c6";
  msg.style.marginLeft = "auto";

}else{

  msg.style.background = "white";
  msg.style.marginRight = "auto";

}

messagesDiv.appendChild(msg);
    messagesDiv.scrollTop =
messagesDiv.scrollHeight;

  });

}, (error) => {

  console.error("Message Load Error:", error);

});

/* LOAD GROUPS */

async function loadGroups() {

  try {

    groupList.innerHTML = "";

    const snapshot = await getDocs(
      collection(db, "Groups")
    );

    snapshot.forEach((doc) => {

      const data = doc.data();

      const group = document.createElement("div");

      group.textContent =
        data.groupName ||
        data.GroupName ||
        "Unnamed Group";

      group.style.padding = "10px";
group.style.margin = "5px";
group.style.background = "#2a3942";
group.style.color = "white";
group.style.cursor = "pointer";
group.style.borderRadius = "5px";

group.addEventListener("click", () => {

  currentGroup =
    data.groupName ||
    data.GroupName;
    selectedUser = null;

document.getElementById(
  "chatTitle"
).textContent =
  "Group: " +
  currentGroup;
    messagesDiv.innerHTML = "";

  alert("Current Group: " + currentGroup);

});

groupList.appendChild(group);

    });

  } catch (error) {

    console.error("Group Load Error:", error);

  }

}
createGroupBtn.addEventListener("click", async () => {

  const groupName =
  prompt("Enter Group Name");

if(!groupName || groupName.trim() === ""){
  return;
}
const existingGroups =
await getDocs(collection(db,"Groups"));

let exists = false;

existingGroups.forEach((doc)=>{

  if(
    doc.data().groupName.toLowerCase()
    ===
    groupName.toLowerCase()
  ){
    exists = true;
  }

});

if(exists){

  alert("Group already exists");
  return;

}

  if (!groupName) return;

  await addDoc(
    collection(db, "Groups"),
    {
      groupName: groupName
    }
  );

  loadGroups();

});
async function loadUsers() {

  userList.innerHTML = "";

  const snapshot =
    await getDocs(
      collection(db, "users")
    );

  snapshot.forEach((doc) => {

    const data = doc.data();

    const user =
      document.createElement("div");

    const status =
  data.status === "online"
    ? "🟢"
    : "⚪";

user.textContent =
  status + " " + data.username;

    user.style.padding = "10px";
    user.style.margin = "5px";
    user.style.background = "#2a3942";
    user.style.color = "white";
    user.style.cursor = "pointer";
    user.style.borderRadius = "5px";

    user.addEventListener("click", () => {

  selectedUser = data.username;

document.getElementById(
  "chatTitle"
).textContent =
  "Private Chat: " +
  selectedUser;

loadPrivateMessages();

});

userList.appendChild(user);

  });

}
loadGroups();
loadUsers();

function loadPrivateMessages() {

  const q = query(
    collection(db, "privateMessages"),
    orderBy("timestamp")
  );

  onSnapshot(q, (snapshot) => {

    messagesDiv.innerHTML = "";

    snapshot.forEach((doc) => {

      const data = doc.data();

      if (
        !(
          (data.sender === currentUsername &&
           data.receiver === selectedUser)
          ||
          (data.sender === selectedUser &&
           data.receiver === currentUsername)
        )
      ) {
        return;
      }

const msg = document.createElement("div");

msg.textContent =
  data.sender + ": " + data.text;

msg.style.padding = "10px";
msg.style.margin = "5px";
msg.style.borderRadius = "8px";
msg.style.maxWidth = "70%";

if(data.sender === currentUsername){

  msg.style.background = "#dcf8c6";
  msg.style.marginLeft = "auto";

}else{

  msg.style.background = "white";
  msg.style.marginRight = "auto";

}

messagesDiv.appendChild(msg);
messagesDiv.scrollTop =
messagesDiv.scrollHeight;



    });

  });

}
logoutBtn.addEventListener("click", async () => {

  try {


await updateDoc(
  doc(db,"users",auth.currentUser.uid),
  {
    status:"offline",
    lastSeen: new Date()
  }
);

await signOut(auth);
    window.location.href =
      "login.html";

  } catch(error) {

    alert(error.message);

  }

});