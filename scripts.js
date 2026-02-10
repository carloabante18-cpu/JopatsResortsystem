// --- SELECTORS ---
const showPopupBtn = document.querySelector(".login-btn");
const formPopup = document.querySelector(".form-popup");
const hidePopupBtn = document.querySelector(".form-popup .close-btn");
const loginSignupLinks = document.querySelectorAll(".form-box .bottom-link a");
const menuOpenButton = document.querySelector("#menu-open-button");
const menuCloseButton = document.querySelector("#menu-close-button");

// Slider Selectors
const slider = document.getElementById('testimonial-slider');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');

// Admin Logic Selectors
const loginForm = document.querySelector(".login form");
const mainContent = document.querySelector("main");
const header = document.querySelector("header");
const dashboard = document.getElementById("dashboard");
const logoutBtn = document.getElementById("logout-btn");

// --- LIGHTBOX DYNAMIC SETUP ---
let lightbox = document.getElementById("lightbox");
if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.id = 'lightbox';
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
        <span class="close-lightbox">&times;</span>
        <img class="lightbox-content" id="lightbox-img" src="">
    `;
    document.body.appendChild(lightbox);
}
const lightboxImg = document.getElementById("lightbox-img");

// --- POPUP DISPLAY LOGIC ---
if (showPopupBtn) {
    showPopupBtn.addEventListener("click", () => document.body.classList.add("show-popup"));
}

if (hidePopupBtn) {
    hidePopupBtn.addEventListener("click", () => {
        document.body.classList.remove("show-popup");
        if(formPopup) formPopup.classList.remove("show-signup");
    });
}

loginSignupLinks.forEach(link => {
    link.addEventListener("click", (e) => {
        e.preventDefault();
        link.id === "signup-link" ? formPopup.classList.add("show-signup") : formPopup.classList.remove("show-signup");
    });
});

// --- ADMIN LOGIN WITH SWEETALERT & SHAKE EFFECT ---
if(loginForm) {
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const usernameInput = loginForm.querySelector("input[type='text']").value;
        const passwordInput = loginForm.querySelector("input[type='password']").value;
        const formContent = loginForm.closest(".form-content"); // Eto yung payuyugyugin

        if (usernameInput === "carlo" && passwordInput === "carlo") {
            // Success Message
            Swal.fire({
                icon: 'success',
                title: 'Welcome Back, Admin Carlo!',
                text: 'Access Granted. Loading Dashboard...',
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true
            });

            setTimeout(() => {
                document.body.classList.remove("show-popup");
                if(header) header.style.display = "none";
                if(mainContent) mainContent.style.display = "none";
                if(dashboard) {
                    dashboard.style.display = "flex";
                    document.body.style.overflow = "hidden"; 
                }
            }, 2000);
            
        } else {
            // --- SHAKE ANIMATION LOGIC ---
            if (formContent) {
                formContent.classList.add("shake-error");
                
                // Alisin ang class after 500ms para pwedeng umulit ang animation
                setTimeout(() => {
                    formContent.classList.remove("shake-error");
                }, 500);
            }

            // Error Message
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Invalid Username or Password!',
                confirmButtonColor: '#3b141c'
            });
        }
    });
}

// --- LOGOUT WITH SWEETALERT ---
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You will be logged out of the Admin System.",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3b141c',
            cancelButtonColor: '#f3961c',
            confirmButtonText: 'Yes, Logout!',
            cancelButtonText: 'No, Stay'
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire({
                    title: 'Logging out...',
                    icon: 'success',
                    showConfirmButton: false,
                    timer: 1000
                });
                setTimeout(() => {
                    window.location.reload();
                }, 1000);
            }
        });
    });
}

// --- MOBILE MENU LOGIC ---
if (menuOpenButton) {
    menuOpenButton.addEventListener("click", () => document.body.classList.toggle("show-mobile-menu"));
}

if (menuCloseButton) {
    menuCloseButton.addEventListener("click", () => document.body.classList.remove("show-mobile-menu"));
}

document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => document.body.classList.remove("show-mobile-menu"));
});

// --- TESTIMONIAL SLIDER LOGIC ---
const scrollAmount = 380; 
if(nextBtn && prevBtn && slider) {
    nextBtn.addEventListener('click', () => slider.scrollBy({ left: scrollAmount, behavior: 'smooth' }));
    prevBtn.addEventListener('click', () => slider.scrollBy({ left: -scrollAmount, behavior: 'smooth' }));
}

// --- GALLERY LIGHTBOX LOGIC ---
document.addEventListener("pointerup", (e) => {
    const clickedImg = e.target.closest(".gallery-item img");
    
    if (clickedImg) {
        lightbox.style.display = "flex";
        lightboxImg.src = clickedImg.src;
        document.body.style.overflow = "hidden"; 
        setTimeout(() => lightbox.classList.add("active"), 10);
        return;
    }

    if (e.target.classList.contains("close-lightbox") || e.target.id === "lightbox") {
        lightbox.classList.remove("active");
        setTimeout(() => {
            lightbox.style.display = "none";
            // Ibalik ang scroll kung hindi naman dashboard ang naka-open
            if (dashboard && dashboard.style.display !== "flex") {
                document.body.style.overflow = "auto";
            }
        }, 300);
    }
});