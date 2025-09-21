// ---- Firebase config ----
const firebaseConfig = {
  apiKey: "AIzaSyAPlVW7iSd-NPOn7TSdfh3Hitvq723b5EE",
  authDomain: "harsh-s-store.firebaseapp.com",
  projectId: "harsh-s-store",
  storageBucket: "harsh-s-store.firebasestorage.app",
  messagingSenderId: "1019270674300",
  appId: "1:1019270674300:web:f3647a0b931d5be39716f9",
  measurementId: "G-9K6119EENT"
};
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// ---- UI Elements ----
const authArea = document.getElementById("authArea");
const profileArea = document.getElementById("profileArea");
const profileEmailSpan = document.getElementById("profileEmail");
const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profileMenu");
const btnLogout = document.getElementById("btnLogout");

const btnSignIn = document.getElementById("btnSignIn");
const btnSignUp = document.getElementById("btnSignUp");
const modalSignin = document.getElementById("modalSignin");
const modalSignup = document.getElementById("modalSignup");
const formSignin = document.getElementById("formSignin");
const formSignup = document.getElementById("formSignup");
const toSignup = document.getElementById("toSignup");
const toSignin = document.getElementById("toSignin");
const searchInput = document.getElementById("searchInput");

// ----- UI helpers -----
function openModal(el) { el.style.display = "flex"; }
function closeModal(el) { el.style.display = "none"; }
function toggleMenu(el) {
  el.style.display = (el.style.display === "flex" || el.style.display === "block") ? "none" : "flex";
  el.style.flexDirection = "column";
}

function setAuthed(email) {
  profileEmailSpan.textContent = email;
  authArea.classList.add("hidden");
  profileArea.classList.remove("hidden");
}
function setLoggedOut() {
  authArea.classList.remove("hidden");
  profileArea.classList.add("hidden");
  profileMenu.style.display = "none";
  profileEmailSpan.textContent = "user@example.com";
}

// ----- Events: open/close modals -----
btnSignIn?.addEventListener("click", () => openModal(modalSignin));
btnSignUp?.addEventListener("click", () => openModal(modalSignup));
document.querySelectorAll("[data-close]").forEach(btn => {
  btn.addEventListener("click", (e) => {
    const card = e.target.closest(".modal");
    closeModal(card);
  });
});
toSignup?.addEventListener("click", (e) => { e.preventDefault(); closeModal(modalSignin); openModal(modalSignup); });
toSignin?.addEventListener("click", (e) => { e.preventDefault(); closeModal(modalSignup); openModal(modalSignin); });
// Close modals when clicking outside card
[modalSignin, modalSignup].forEach(m => {
  m.addEventListener("click", (e) => { if (e.target === m) { closeModal(m); } });
});

// ----- Firebase Auth Submit -----
formSignin?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(formSignin);
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");
  if (!email || password.length < 6) { alert("Invalid credentials."); return; }
  try {
    await auth.signInWithEmailAndPassword(email, password);
    closeModal(modalSignin);
  } catch (err) {
    alert("Sign In Error: " + err.message);
  }
});

formSignup?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const data = new FormData(formSignup);
  const email = String(data.get("email") || "").trim();
  const password = String(data.get("password") || "");
  const confirm = String(data.get("confirm") || "");
  if (!email || password.length < 6 || password !== confirm) { alert("Check your inputs."); return; }
  try {
    await auth.createUserWithEmailAndPassword(email, password);
    closeModal(modalSignup);
  } catch (err) {
    alert("Sign Up Error: " + err.message);
  }
});

btnLogout?.addEventListener("click", () => auth.signOut());

// ----- Profile menu -----
profileBtn?.addEventListener("click", () => toggleMenu(profileMenu));
document.addEventListener("click", (e) => {
  if (!profileArea.contains(e.target)) { profileMenu.style.display = "none"; }
});

// ----- Search filter (client-side demo) -----
searchInput?.addEventListener("input", () => {
  const q = searchInput.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    const text = (card.innerText + " " + (card.dataset.tags || "")).toLowerCase();
    card.style.display = text.includes(q) ? "" : "none";
  });
});

// ----- Hero stars canvas FULL PAGE PARALLAX -----
(function starfield() {
  const c = document.getElementById("stars");
  if (!c) return;
  const ctx = c.getContext("2d");
  let W, H, stars = [];
  function resize() {
    // Cover the entire scrollable area, not just the viewport!
    W = c.width = window.innerWidth;
    // Always recalculate for the tallest scroll area
    H = c.height = Math.max(
      document.documentElement.scrollHeight,
      document.body.scrollHeight,
      window.innerHeight
    );
    stars = Array.from({ length: Math.floor(W * H / 2500) }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.4 + 0.2,
      s: Math.random() * 0.6 + 0.2
    }));
  }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("scroll", () => {
    const fullHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight, window.innerHeight);
    if (c.height !== fullHeight) resize();
  });
  function draw() {
    ctx.clearRect(0, 0, W, H);
    for (const st of stars) {
      ctx.beginPath();
      ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(160, 210, 255, .8)";
      ctx.fill();
      st.x -= st.s * 0.3;
      if (st.x < -2) { st.x = W + 2; st.y = Math.random() * H; }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();

// ----- Firebase Auth UI State -----
auth.onAuthStateChanged(function(user) {
  if (user) {
    setAuthed(user.email);
  } else {
    setLoggedOut();
  }
});
