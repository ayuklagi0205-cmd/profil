// ===== 1. DARK MODE TOGGLE =====

// Ambil elemen dari HTML
const themeToggle = document.querySelector('#themeToggle');
const htmlElement = document.documentElement;

// Cek apakah user punya preferensi tema tersimpan
const currentTheme = localStorage.getItem('theme');

if (currentTheme === 'dark') {
    htmlElement.setAttribute('data-theme', 'dark');
    themeToggle.textContent = '☀️';
}

// Event listener untuk klik tombol
themeToggle.addEventListener('click', function() {
    const currentTheme = htmlElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        // Ganti ke light mode
        htmlElement.removeAttribute('data-theme');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
        console.log('Mode: Light');
    } else {
        // Ganti ke dark mode
        htmlElement.setAttribute('data-theme', 'dark');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
        console.log('Mode: Dark');
    }
});

// ===== 2. SMOOTH SCROLL =====

// Ambil semua link navigasi
const navLinks = document.querySelectorAll('.nav-link');

// Loop untuk setiap link
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault(); // Cegah jump langsung
        
        // Ambil target section
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        // Scroll smooth
        targetSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
        
        console.log('Scroll ke:', targetId);
    });
});

// ===== 3. SKILL BAR ANIMATION =====

const skillBars = document.querySelectorAll('.skill-progress');

function animateSkillBars() {
    skillBars.forEach(bar => {
        // Cek posisi bar di layar
        const barPosition = bar.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
        
        // Jika bar terlihat di layar
        if (barPosition < screenHeight - 100) {
            const targetWidth = bar.getAttribute('data-progress');
            bar.style.width = targetWidth + '%';
        }
    });
}

// Jalankan saat scroll
window.addEventListener('scroll', animateSkillBars);

// Jalankan saat halaman dimuat
window.addEventListener('load', animateSkillBars);

// ===== 4. FORM VALIDATION =====

const contactForm = document.querySelector('#contactForm');
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const phoneInput = document.querySelector('#phone');
const subjectSelect = document.querySelector('#subject');
const messageTextarea = document.querySelector('#message');
const successMessage = document.querySelector('#successMessage');

// Fungsi validasi email
function isValidEmail(email) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

// Fungsi validasi phone
function isValidPhone(phone) {
    const phonePattern = /^[0-9]{10,13}$/;
    return phone === '' || phonePattern.test(phone);
}

// Fungsi tampilkan error
function showError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.add('error');
}

// Fungsi hapus error
function removeError(input) {
    const formGroup = input.parentElement;
    formGroup.classList.remove('error');
}

// Event listener form submit
contactForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Cegah form submit
    
    let isValid = true;

    // Validasi Nama
    if (nameInput.value.trim() === '') {
        showError(nameInput);
        isValid = false;
    } else {
        removeError(nameInput);
    }

    // Validasi Email
    if (!isValidEmail(emailInput.value.trim())) {
        showError(emailInput);
        isValid = false;
    } else {
        removeError(emailInput);
    }

    // Validasi Phone
    if (!isValidPhone(phoneInput.value.trim())) {
        showError(phoneInput);
        isValid = false;
    } else {
        removeError(phoneInput);
    }

    // Validasi Subject
    if (subjectSelect.value === '') {
        showError(subjectSelect);
        isValid = false;
    } else {
        removeError(subjectSelect);
    }

    // Validasi Message
    if (messageTextarea.value.trim() === '') {
        showError(messageTextarea);
        isValid = false;
    } else {
        removeError(messageTextarea);
    }

    // Jika semua valid
    if (isValid) {
        // Tampilkan sukses
        successMessage.style.display = 'block';
        
        // Log ke console
        console.log('=== FORM DATA ===');
        console.log('Nama:', nameInput.value);
        console.log('Email:', emailInput.value);
        console.log('Phone:', phoneInput.value);
        console.log('Subject:', subjectSelect.value);
        console.log('Message:', messageTextarea.value);
        
        // Reset form
        contactForm.reset();
        
        // Sembunyikan pesan setelah 5 detik
        setTimeout(function() {
            successMessage.style.display = 'none';
        }, 5000);
    }
});

// Real-time validation
nameInput.addEventListener('input', function() {
    if (this.value.trim() !== '') {
        removeError(this);
    }
});

emailInput.addEventListener('input', function() {
    if (isValidEmail(this.value.trim())) {
        removeError(this);
    }
});

phoneInput.addEventListener('input', function() {
    if (isValidPhone(this.value.trim())) {
        removeError(this);
    }
});

subjectSelect.addEventListener('change', function() {
    if (this.value !== '') {
        removeError(this);
    }
});

messageTextarea.addEventListener('input', function() {
    if (this.value.trim() !== '') {
        removeError(this);
    }
});

console.log('Form validation siap!');
