
/* Firebase v9 Modular SDK */
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.23.0/firebase-app.js";
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/9.23.0/firebase-auth.js";

/* Firebase Configuration */
const firebaseConfig = {
    apiKey: "AIzaSyCijLo3niPqD-Nwjx3-lpJlSYsNUYkNgqg",
    authDomain: "cbtboy.firebaseapp.com",
    projectId: "cbtboy",
    storageBucket: "cbtboy.firebasestorage.app",
    messagingSenderId: "961497423158",
    appId: "1:961497423158:web:9224307ba88da17a956797",
    measurementId: "G-XEW5255KD7"
};
/* Initialize Firebase */
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* Utility function to safely show messages */
function showMessage(el, msg, color = "red") {
  if (el) {
    el.textContent = msg;
    el.style.color = color;
  } else {
    alert(msg);
  }
}

alert("Welcome to login page");

/* Auto-update footer year */
try {
  const y = new Date().getFullYear();
  const el = document.getElementById("current-year") || 
             document.querySelector(".current-year");
  if (el) el.textContent = y;
} catch (e) {
  console.warn("Year update failed", e);
}

/* Mobile nav toggle */
(() => {
  try {
    const toggle = document.querySelector(".nav-toggle");
    const nav = document.querySelector(".nav-links");
    if (!toggle || !nav) return;

    const setExpanded = (val) =>
      toggle.setAttribute("aria-expanded", String(val));

    toggle.addEventListener("click", (e) => {
      const open = nav.classList.toggle("open");
      setExpanded(open);
      e.stopPropagation();
    });

    // close when clicking a link
    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        setExpanded(false);
      })
    );

    // close on outside click
    document.addEventListener("click", (ev) => {
      if (!nav.classList.contains("open")) return;
      if (!nav.contains(ev.target) && !toggle.contains(ev.target)) {
        nav.classList.remove("open");
        setExpanded(false);
      }
    });
  } catch (err) {
    console.warn("Nav toggle init failed", err);
  }
})();

/* Signup */
const signupBtn = document.getElementById("signupBtn");
if (signupBtn) {
  signupBtn.addEventListener("click", () => {
    const email = document.getElementById("signup-email")?.value;
    const password = document.getElementById("signup-password")?.value;
    const message = document.getElementById("signup-message");

    if (!email || !password) {
      showMessage(message, "Please fill all fields");
      return;
    }

    if (password.length < 6) {
      showMessage(message, "Password must be at least 6 characters");
      return;
    }

    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        showMessage(message, "Signup successful! Redirecting...", "lime");
        setTimeout(() => (window.location.href = "login.html"), 1200);
      })
      .catch((error) => {
        if (error.code === "auth/email-already-in-use") {
          showMessage(message, "Email already registered. Try logging in.");
        } else if (error.code === "auth/invalid-email") {
          showMessage(message, "Invalid email address");
        } else {
          showMessage(message, error.message);
        }
      });
  });
}

/* Login */
const loginBtn = document.getElementById("loginBtn");
if (loginBtn) {
  loginBtn.addEventListener("click", () => {
    const email = document.getElementById("login-email")?.value;
    const password = document.getElementById("login-password")?.value;
    const message = document.getElementById("login-message");

    if (!email || !password) {
      showMessage(message, "Please fill all fields");
      return;
    }

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        showMessage(message, "Login successful! Redirecting...", "lime");
        setTimeout(() => (window.location.href = "exam.html"), 1200); // Fixed: removed space
      })
      .catch((error) => {
        // Handle different error types
        if (error.code === "auth/user-not-found") {
          showMessage(
            message,
            "User not found. Redirecting to signup...",
            "orange"
          );
          setTimeout(() => (window.location.href = "index.html"), 1300);
        } else if (error.code === "auth/wrong-password") {
          showMessage(message, "Incorrect password");
        } else if (error.code === "auth/invalid-email") {
          showMessage(message, "Invalid email address");
        } else {
          showMessage(message, error.message);
        }
      });
  });
}