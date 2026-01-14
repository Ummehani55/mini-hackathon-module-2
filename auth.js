import { auth } from "./firebase.js";
import { 
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.7.0/firebase-auth.js";

// SIGNUP
export const signup = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    alert("Signup successful");
    window.location.href = "login.html";
  } catch (err) { 
    alert(err.message); 
  }
};

// LOGIN
export const login = async () => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  try {
    await signInWithEmailAndPassword(auth, email, password);
    alert("Login successful");
    window.location.href = "index.html";
  } catch (err) {
    alert(err.message);
  }
};

// LOGOUT
export const logout = async () => {
  await signOut(auth);
  window.location.href = "./login.html";
};

// PROTECT PAGES
// export const checkAuth = () => {
//   onAuthStateChanged(auth, (user) => {
//     if (!user) window.location.href = "login.html";
//   });
// };

export const checkAuth = (callback) => {
  onAuthStateChanged(auth, (user) => {
    if (!user) {
      window.location.href = "./login.html";
    } else {
      callback(user);
    }
  });
};

