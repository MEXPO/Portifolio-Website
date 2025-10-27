// document.addEventListener("DOMContentLoaded", function() {
//     const menuToggle = document.querySelector('.menu-toggle');
//     const navMenu = document.querySelector('nav ul');

//     menuToggle.addEventListener('click', function() {
//         navMenu.classList.toggle('active');
//         menuToggle.querySelector('i').classList('fa-bars');
//         menuToggle.querySelector('i').classList('fa-times');
//     })

//     document.querySelectorAll('nav a').forEach(link => {
//         link.addEventListener('click', function() {
//         navMenu.classList.remove('active');
//         menuToggle.querySelector('i').classList('fa-bars');
//         menuToggle.querySelector('i').classList('fa-times');
//         })
//     })

//     // Text typing effect
//     const texts = [
//         "Fronted Developer",
//         "UI/UX Designer",
//         "Web Consultat",
//     ];
//     let textIndex = 0;
//     let charIndex = 0;
//     let isDeleting = false;
//     let typingDelay = 100;

//     function type() {
//         const currentText = texts[textIndex];
//         const typingElement = querySelector(".typing-text")

//         if (isDeleting) {
//             typingElement.textContent = currentText.substring(0, charIndex -1);
//             charIndex--;
//             typingDelay = 50;
//         } else {
//             typingElement.textContent = currentText.substring(0, charIndex + 1);
//             charIndex++;
//             typingDelay = 100;
//         }

//         if (!isDeleting && charIndex === currentText.length) {
//             isDeleting = true;
//             typingDelay = 1500;
//         } else if (isDeleting && charIndex === 0) {
//             isDeleting = false;
//             textIndex = (textIndex + 1) % texts.length;
//             typingDelay = 500;
//         }

//         setTimeout(type, typingDelay);
//     }

//     // Start typing effect after a delay
//     setTimeout(type, 1000);

//     // Smooth scrolling for anchor links
//     document.addEventListenerAll('a[href^="#"]').forEach(anchor => {
//         anchor.addEventListener('click', function (e) {
//             e.praventDefault();

//             const targetId = this.getAtribute('href');
//             if (targetId === '#') return;

//             const targetElement = document.querySelector(targetId);
//             if (targetElement) {
//                 window.scrollTo({
//                     top: targetElement.offsetTop - 80,
//                     behavior: 'smooth'
//                 });
//             } 
//         });
//     });

// });

document.addEventListener("DOMContentLoaded", function () {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav ul');
    const menuIcon = menuToggle.querySelector('i');

    // 🔹 Mobil menyu ochib-yopish
    menuToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
        menuIcon.classList.toggle('fa-bars');
        menuIcon.classList.toggle('fa-times');
    });

    // 🔹 Menyudan element bosilganda menyuni yopish
    document.querySelectorAll('nav a').forEach(link => {
        link.addEventListener('click', function () {
            navMenu.classList.remove('active');
            menuIcon.classList.add('fa-bars');
            menuIcon.classList.remove('fa-times');
        });
    });

    // 🔹 Matn yozilish effekti (typing effect)
    const texts = [
        "Frontend Developer",
        "UI/UX Designer",
        "Web Consultant"
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;
    const typingElement = document.querySelector(".typing-text");

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50;
        } else {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100;
        }

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typingDelay = 1500;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingDelay = 500;
        }

        setTimeout(type, typingDelay);
    }

    // 🔹 Effektni boshlash
    setTimeout(type, 1000);

    // 🔹 Smooth scroll (yumshoq aylantirish)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
