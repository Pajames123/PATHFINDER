/**
 * PATHFINDER INTERACTIVE LOGIC
 * Master Script: Counters, Filtering, Search, & Navigation
 */

document.addEventListener('DOMContentLoaded', () => {

    // 1. IMPACT COUNTER ANIMATION
    const counters = document.querySelectorAll('.metric-number');
    const animationSpeed = 200; 

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const current = +counter.innerText;
                const increment = target / animationSpeed;

                if (current < target) {
                    counter.innerText = Math.ceil(current + increment);
                    setTimeout(updateCount, 1);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    const impactSection = document.querySelector('.impact-ribbon');
    if (impactSection) observer.observe(impactSection);


    // 2. DYNAMIC FILTERING LOGIC (Vault & Reform Lab)
    const filterButtons = document.querySelectorAll('.filter-btn');
    const itemsToFilter = document.querySelectorAll('.resource-item, .project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const currentActive = btn.parentElement.querySelector('.active');
            if (currentActive) currentActive.classList.remove('active');
            this.classList.add('active');

            const filterValue = this.getAttribute('data-filter') || this.innerText.toLowerCase();

            itemsToFilter.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filterValue === 'all' || filterValue === 'all resources' || category === filterValue) {
                    item.style.display = 'flex';
                    item.style.opacity = '1';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });


    // 3. VAULT SEARCH ENGINE
    const vaultSearch = document.getElementById('vaultSearch');
    const resourceList = document.querySelector('.resource-list');

    if (vaultSearch && resourceList) {
        vaultSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const resources = resourceList.querySelectorAll('.resource-item');
            let foundMatch = false;

            resources.forEach(item => {
                const textContent = item.innerText.toLowerCase();
                if (textContent.includes(query)) {
                    item.style.display = 'flex';
                    foundMatch = true;
                } else {
                    item.style.display = 'none';
                }
            });

            // Handle "No Results" message
            let noResultsMsg = document.getElementById('no-results');
            if (!foundMatch) {
                if (!noResultsMsg) {
                    noResultsMsg = document.createElement('p');
                    noResultsMsg.id = 'no-results';
                    noResultsMsg.style.cssText = 'padding: 40px; text-align: center; color: var(--slate);';
                    noResultsMsg.innerText = "No resources match your search.";
                    resourceList.appendChild(noResultsMsg);
                }
            } else if (noResultsMsg) {
                noResultsMsg.remove();
            }
        });
    }


    // 4. AUTHENTICATION REDIRECT
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = loginForm.querySelector('.login-btn');
            submitBtn.innerText = "Authenticating...";
            submitBtn.disabled = true;

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 1500);
        });
    }

    // 5. SMOOTH SCROLLING
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});