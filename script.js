// MNTC Events Page — Advanced Interactive Animations & Detail View Engine

document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. DYNAMIC RENDERING OF ALL 24 EVENTS
    // -------------------------------------------------------------
    const eventsContainer = document.getElementById('events-container');

    function renderEvents(data) {
        if (!eventsContainer) return;
        eventsContainer.innerHTML = '';

        data.forEach((evt, idx) => {
            const num = (idx + 1).toString().padStart(2, '0');
            const card = document.createElement('article');
            card.className = 'event-card tilt-card reveal';
            card.setAttribute('data-category', evt.category);
            card.setAttribute('data-id', evt.id);

            card.innerHTML = `
                <div class="event-card__index">${num}</div>
                <div class="event-card__image-container">
                    <img src="${evt.image}" alt="${evt.title}" class="event-card__image" loading="lazy">
                    <div class="event-card__image-overlay"></div>
                </div>
                <div class="event-card__content">
                    <div class="event-card__date">${evt.date}</div>
                    <h3 class="event-card__title">${evt.title}</h3>
                    <p class="event-card__desc">${evt.desc}</p>
                    <a href="#${evt.id}" class="event-card__link explore-btn" data-id="${evt.id}">Explore Challenge</a>
                </div>
            `;

            eventsContainer.appendChild(card);
        });

        // Re-initialize interactions
        initTiltCards();
        initScrollReveals();
        initModalEvents();
    }

    // Load initial 24 events
    if (typeof eventsData !== 'undefined') {
        renderEvents(eventsData);
    }

    // -------------------------------------------------------------
    // 2. EVENT DETAIL MODAL ENGINE
    // -------------------------------------------------------------
    const modal = document.getElementById('event-modal');
    const modalClose = document.getElementById('modal-close');
    const modalImg = document.getElementById('modal-img');
    const modalBadge = document.getElementById('modal-badge');
    const modalDate = document.getElementById('modal-date');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalOrganizer = document.getElementById('modal-organizer');
    const modalPrizes = document.getElementById('modal-prizes');
    const modalFormat = document.getElementById('modal-format');
    const modalOverview = document.getElementById('modal-overview');
    const modalRules = document.getElementById('modal-rules');

    function openModal(evtId) {
        const evt = eventsData.find(e => e.id === evtId);
        if (!evt || !modal) return;

        modalImg.src = evt.image;
        modalBadge.textContent = evt.badge || evt.category;
        modalDate.textContent = evt.date;
        modalTitle.textContent = evt.title;
        modalDesc.textContent = evt.desc;

        if (evt.details) {
            modalOrganizer.textContent = evt.details.organizer || "Maths N Tech Club, NIT Durgapur";
            modalPrizes.textContent = evt.details.prizes || "Certificates & Rewards";
            modalFormat.textContent = evt.details.format || "Standard Competition";
            modalOverview.textContent = evt.details.overview || evt.desc;

            modalRules.innerHTML = '';
            if (evt.details.rules) {
                evt.details.rules.forEach(rule => {
                    const li = document.createElement('li');
                    li.textContent = rule;
                    modalRules.appendChild(li);
                });
            }
        }

        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;
        modal.classList.remove('active');
        document.body.style.overflow = '';
        history.pushState("", document.title, window.location.pathname + window.location.search);
    }

    function initModalEvents() {
        document.querySelectorAll('.explore-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const id = btn.getAttribute('data-id');
                openModal(id);
            });
        });
    }

    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }

    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    // Check URL hash on load
    if (window.location.hash) {
        const hashId = window.location.hash.substring(1);
        setTimeout(() => openModal(hashId), 400);
    }

    // -------------------------------------------------------------
    // 3. CUSTOM CURSOR & TRAIL EFFECT
    // -------------------------------------------------------------
    const cursor = document.querySelector('.custom-cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    
    if (cursor && cursorDot) {
        let mouseX = 0, mouseY = 0;
        let cursorX = 0, cursorY = 0;
        
        window.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
        });
        
        function animateCursor() {
            cursorX += (mouseX - cursorX) * 0.15;
            cursorY += (mouseY - cursorY) * 0.15;
            cursor.style.transform = `translate3d(${cursorX - 10}px, ${cursorY - 10}px, 0)`;
            requestAnimationFrame(animateCursor);
        }
        animateCursor();

        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('a, button, .event-card, .filter-pill, .nav-link')) {
                cursor.classList.add('hover');
                cursorDot.classList.add('hover');
            } else {
                cursor.classList.remove('hover');
                cursorDot.classList.remove('hover');
            }
        });
    }

    // -------------------------------------------------------------
    // 4. CANVAS BACKGROUND PARTICLES
    // -------------------------------------------------------------
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        });

        class Particle {
            constructor() {
                this.reset();
            }

            reset() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
                this.alpha = Math.random() * 0.6 + 0.2;
                this.color = Math.random() > 0.5 ? '#00f5d4' : '#7b2ff7';
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.save();
                ctx.globalAlpha = this.alpha;
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
                ctx.restore();
            }
        }

        const particles = Array.from({ length: 70 }, () => new Particle());

        function animateParticles() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.save();
                        ctx.globalAlpha = (1 - dist / 120) * 0.15;
                        ctx.strokeStyle = '#00f5d4';
                        ctx.lineWidth = 0.8;
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                        ctx.restore();
                    }
                }
            }

            particles.forEach(p => {
                p.update();
                p.draw();
            });

            requestAnimationFrame(animateParticles);
        }

        animateParticles();
    }

    // -------------------------------------------------------------
    // 5. 3D TILT EFFECT ON CARDS
    // -------------------------------------------------------------
    function initTiltCards() {
        const cards = document.querySelectorAll('.tilt-card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 15;
                const rotateY = (centerX - x) / 15;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px) scale(1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px) scale(1)`;
            });
        });
    }

    // -------------------------------------------------------------
    // 6. SCROLL REVEAL ANIMATIONS
    // -------------------------------------------------------------
    function initScrollReveals() {
        const reveals = document.querySelectorAll('.reveal');
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            });
        }, { threshold: 0.1 });

        reveals.forEach(el => revealObserver.observe(el));
    }

    // -------------------------------------------------------------
    // 7. EVENT CATEGORY FILTERING LOGIC
    // -------------------------------------------------------------
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');
            const eventCards = document.querySelectorAll('.event-card');

            eventCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px) scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 8. COUNTER ANIMATION FOR STATS
    // -------------------------------------------------------------
    const statNumbers = document.querySelectorAll('.stat-number');
    let animatedStats = false;

    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !animatedStats) {
                animatedStats = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    let count = 0;
                    const duration = 2000;
                    const step = Math.ceil(target / (duration / 16));

                    const timer = setInterval(() => {
                        count += step;
                        if (count >= target) {
                            stat.textContent = target + '+';
                            clearInterval(timer);
                        } else {
                            stat.textContent = count + '+';
                        }
                    }, 16);
                });
            }
        }, { threshold: 0.5 });

        statsObserver.observe(statsSection);
    }
});
