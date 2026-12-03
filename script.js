
// ======================================
// CINEHOME JAVASCRIPT
// ======================================

// Check logged-in user
function getUser() {
    return localStorage.getItem("cinehomeUser");
}


// ======================================
// PAGE PROTECTION
// ======================================

const currentPage = window.location.pathname;
const isLoginPage = currentPage.endsWith("/login.html");
const isProtectedPage = document.body.classList.contains("protected-page");

if (isProtectedPage && !getUser()) {
    window.location.replace("login.html");
}

if (isLoginPage && getUser()) {
    window.location.replace("index.html");
}


// ======================================
// LOGIN
// ======================================

const loginForm = document.getElementById("loginForm");

if (loginForm) {

    loginForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const email = document.getElementById("email").value.trim();
        const password = document.getElementById("password").value;

        if (!email || !password) {
            alert("Please enter your email and password.");
            return;
        }

        // Save login information
        localStorage.setItem("cinehomeUser", email);

        // Go to homepage
        window.location.replace("index.html");

    });

}


// ======================================
// USER INFORMATION
// ======================================

function updateUser() {

    const user = getUser();

    if (!user) return;

    const firstLetter = user.charAt(0).toUpperCase();
    const displayName = user.split("@")[0];

    const sidebarEmail = document.getElementById("sidebarEmail");
    const userAvatar = document.getElementById("userAvatar");
    const welcomeUser = document.getElementById("welcomeUser");

    if (sidebarEmail) {
        sidebarEmail.textContent = user;
    }

    if (userAvatar) {
        userAvatar.textContent = firstLetter;
    }

    if (welcomeUser) {
        welcomeUser.textContent = "Welcome, " + displayName;
    }
}

updateUser();


// ======================================
// SIDEBAR OPEN AND CLOSE
// ======================================

const sidebar = document.getElementById("sidebar");
const menuBtn = document.getElementById("menuBtn");
const closeMenu = document.getElementById("closeMenu");
const overlay = document.getElementById("overlay");

function openSidebar() {

    if (!sidebar) return;

    sidebar.classList.add("open");
    overlay.classList.add("show");

}

function closeSidebar() {

    if (!sidebar) return;

    sidebar.classList.remove("open");
    overlay.classList.remove("show");

}

if (menuBtn) {
    menuBtn.addEventListener("click", openSidebar);
}

if (closeMenu) {
    closeMenu.addEventListener("click", closeSidebar);
}

if (overlay) {
    overlay.addEventListener("click", closeSidebar);
}

// Close sidebar after clicking a navigation link
document.querySelectorAll(".side-nav a").forEach(function(link) {

    link.addEventListener("click", closeSidebar);

});

// Close with Escape key
document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSidebar();
    }

});


// ======================================
// LOGOUT
// ======================================

const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", function() {

        localStorage.removeItem("cinehomeUser");

        window.location.replace("login.html");

    });

}


// ======================================
// CONTACT FORM
// ======================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        alert("Thank you! Your message has been received.");

        contactForm.reset();

    });

}
