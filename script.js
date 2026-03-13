// script.js

document.addEventListener('DOMContentLoaded', () => {

    // 1. Sticky Navigation
    const mainHeader = document.getElementById('mainHeader');
    const stickyPoint = 40; // Pixels to scroll before becoming sticky

    window.addEventListener('scroll', () => {
        if (window.scrollY > stickyPoint) {
            mainHeader.classList.add('sticky');
        } else {
            mainHeader.classList.remove('sticky');
        }
    });

    // 2. Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const desktopNav = document.querySelector('.desktop-nav');

    if(mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            desktopNav.classList.toggle('active');
            // Toggle icon between bars and times
            const icon = mobileMenuBtn.querySelector('i');
            if(desktopNav.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // 3. Counter Animation (Placements Section)
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    // Function to run counter
    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target'); // Cast to number
                const count = +counter.innerText;

                // Lower inc to slow and higher to fast
                const inc = target / speed;

                // Check if target is reached
                if (count < target) {
                    // Add inc to count and output in counter
                    // Handle decimal precision appropriately (14.2 LPA case)
                    if(target % 1 !== 0) {
                        counter.innerText = (count + inc).toFixed(1);
                    } else {
                        counter.innerText = Math.ceil(count + inc);
                    }
                    // Call function every ms
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    }

    // Intersection Observer to trigger counter when in view
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target); // Run only once
            }
        });
    }, observerOptions);

    const statsGrid = document.getElementById('statsGrid');
    if (statsGrid) {
        observer.observe(statsGrid);
    }

    // 4. Life at KCC Tabs (Sleek indicator concept)
    const tabs = document.querySelectorAll('.life-tabs-sleek li');
    if(tabs.length > 0) {
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all
                tabs.forEach(t => t.classList.remove('active'));
                // Add active class to clicked
                tab.classList.add('active');
                
                // In a full implementation, this would also toggle different image galleries below
            });
        });
    }
});
