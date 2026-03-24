// ================= SECTIONS =================
const home = document.querySelector('.home');
const stats = document.querySelector('.stats');
const contact = document.querySelector('.contact');
const about = document.getElementById('aboutSection');
const cert = document.getElementById('certificateSection');
const skills = document.getElementById('skillsSection');
const projects = document.getElementById('projectsSection');

// ================= NAV LINKS =================
const navLinks = document.querySelectorAll('.nav-links a');

// ================= HIDE ALL =================
function hideAll() {
    [home, stats, contact, about, cert, skills, projects].forEach(sec => {
        if (sec) {
            sec.style.display = "none";
            sec.style.opacity = "0";
        }
    });
}

// ================= SHOW =================
function showSection(section, displayType = "block") {
    if (!section) return;

    section.style.display = displayType;

    setTimeout(() => {
        section.style.opacity = "1";
    }, 50);
}
// Select project section
const projectBoxes = document.querySelectorAll('.project-box');

window.addEventListener('scroll', () => {
    projectBoxes.forEach(box => {
        const position = box.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            box.classList.add('show');
        }
    });
});
// ================= ACTIVE =================
function removeActive() {
    navLinks.forEach(link => link.classList.remove('active'));
}

// ================= NAV CLICK =================
navLinks.forEach((link, index) => {
    link.addEventListener('click', function(e) {
        e.preventDefault();

        hideAll();
        removeActive();
        link.classList.add('active');

        setTimeout(() => {

            if (index === 0) {
                showSection(home, "flex");
                showSection(stats, "flex");
            }

            if (index === 1) {
                showSection(about);
            }

            if (index === 2) {
                showSection(cert);
            }

            if (index === 3) {
                showSection(skills);
            }

            if (index === 4) {
                showSection(projects);
            }

            if (index === 5) {
                showSection(contact);
            }

        }, 200);
    });
});

// ================= INITIAL LOAD =================
document.addEventListener("DOMContentLoaded", () => {
    hideAll();
    showSection(home, "flex");
    showSection(stats, "flex");
});


// ================= CERTIFICATE POPUP =================
const certImages = document.querySelectorAll(".cert-card img");
const popup = document.getElementById("certPopup");
const popupImg = document.getElementById("popupImg");
const closePopup = document.getElementById("closePopup");

certImages.forEach(img => {
    img.addEventListener("click", () => {
        popup.style.display = "flex";
        popupImg.src = img.src;
    });
});

closePopup.addEventListener("click", () => {
    popup.style.display = "none";
});

popup.addEventListener("click", (e) => {
    if (e.target === popup) {
        popup.style.display = "none";
    }
});


// ================= VIEW WORK BUTTON =================
document.querySelector(".btn-primary").addEventListener("click", (e) => {
    e.preventDefault();

    hideAll();
    removeActive();

    showSection(projects);
});


// ================= ABOUT → CONTACT BUTTON =================
document.getElementById("aboutContactBtn").addEventListener("click", (e) => {
    e.preventDefault();

    hideAll();
    removeActive();

    showSection(contact);
});