// =============================================
// DOM Content Loaded
// =============================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavbar();
    initMobileMenu();
    initCounterAnimation();
    initTabs();
    initAdmissionHelper();
    initNoticeBoard();
    initVirtualTour();
    initGallery();
    initContactForm();
    initChatbot();
    initScrollToTop();
    initCountdown();
    initSmoothScroll();
});

// =============================================
// Navbar Scroll Effect
// =============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// =============================================
// Mobile Menu
// =============================================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    
    if (mobileMenuBtn && navLinks) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            mobileMenuBtn.classList.toggle('active');
        });
        
        // Close menu when clicking on a link
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                mobileMenuBtn.classList.remove('active');
            });
        });
    }
}

// =============================================
// Counter Animation
// =============================================
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = convertToBanglaNumber(Math.floor(current));
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = convertToBanglaNumber(target);
            }
        };
        
        updateCounter();
    };
    
    // Intersection Observer for counter animation
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(counter => observer.observe(counter));
}

// Convert English number to Bangla
function convertToBanglaNumber(num) {
    const banglaDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return num.toString().split('').map(digit => banglaDigits[parseInt(digit)] || digit).join('');
}

// =============================================
// Tabs Functionality
// =============================================
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');
            
            // Remove active class from all
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked
            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');
        });
    });
}

// =============================================
// Admission Helper
// =============================================
function initAdmissionHelper() {
    const ageInput = document.getElementById('studentAge');
    const checkBtn = document.getElementById('checkClassBtn');
    const resultBox = document.getElementById('classResult');
    
    if (checkBtn && ageInput && resultBox) {
        checkBtn.addEventListener('click', () => {
            const age = parseInt(ageInput.value);
            
            if (!age || age < 5 || age > 18) {
                resultBox.innerHTML = `
                    <div class="result-icon">⚠️</div>
                    <div class="result-text" style="color: var(--error);">
                        অনুগ্রহ করে ৫ থেকে ১৮ এর মধ্যে একটি বৈধ বয়স দিন।
                    </div>
                `;
                return;
            }
            
            let classInfo = getClassByAge(age);
            
            resultBox.innerHTML = `
                <div class="result-icon">📚</div>
                <div class="result-text">
                    <strong style="font-size: 1.2rem; color: var(--primary);">${classInfo.class}</strong>
                    <p style="margin-top: 0.5rem;">${classInfo.description}</p>
                </div>
            `;
            
            resultBox.style.animation = 'fadeIn 0.5s ease';
        });
    }
}

function getClassByAge(age) {
    const ageClassMap = {
        5: { class: 'ষষ্ঠ শ্রেণি', description: 'প্রাথমিক শিক্ষার শুরু' },
        6: { class: 'ষষ্ঠ শ্রেণি', description: 'প্রাথমিক শিক্ষার শুরু' },
        7: { class: 'সপ্তম শ্রেণি', description: 'মাধ্যমিক শিক্ষার দ্বিতীয় ধাপ' },
        8: { class: 'অষ্টম শ্রেণি', description: 'জেএসসি পরীক্ষার প্রস্তুতি' },
        9: { class: 'নবম শ্রেণি', description: 'এসএসসি পরীক্ষার প্রস্তুতি শুরু' },
        10: { class: 'দশম শ্রেণি', description: 'এসএসসি পরীক্ষার চূড়ান্ত প্রস্তুতি' },
        11: { class: 'দশম শ্রেণি', description: 'এসএসসি পরীক্ষার চূড়ান্ত প্রস্তুতি' },
        12: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' },
        13: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' },
        14: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' },
        15: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' },
        16: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' },
        17: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' },
        18: { class: 'দশম শ্রেণি', description: 'বোর্ড পরীক্ষার্থী' }
    };
    
    return ageClassMap[age] || { class: 'যোগাযোগ করুন', description: 'বিশেষ ক্ষেত্রে স্কুল অফিসে যোগাযোগ করুন' };
}

// =============================================
// Notice Board Scrolling
// =============================================
function initNoticeBoard() {
    const noticeScroll = document.getElementById('noticeScroll');
    const pauseBtn = document.getElementById('pauseNotice');
    
    if (!noticeScroll) return;
    
    // Clone notices for infinite scroll
    const notices = noticeScroll.innerHTML;
    noticeScroll.innerHTML = notices + notices;
    
    let isPaused = false;
    
    if (pauseBtn) {
        pauseBtn.addEventListener('click', () => {
            isPaused = !isPaused;
            noticeScroll.classList.toggle('paused', isPaused);
            pauseBtn.innerHTML = isPaused ? '<span>▶️</span>' : '<span>⏸️</span>';
        });
    }
    
    // Pause on hover
    noticeScroll.addEventListener('mouseenter', () => {
        noticeScroll.classList.add('paused');
    });
    
    noticeScroll.addEventListener('mouseleave', () => {
        if (!isPaused) {
            noticeScroll.classList.remove('paused');
        }
    });
}

// =============================================
// Virtual Tour
// =============================================
function initVirtualTour() {
    const tourCards = document.querySelectorAll('.tour-card');
    const modal = document.getElementById('tourModal');
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const closeModal = document.getElementById('closeModal');
    
    const tourData = {
        building: {
            image: 'images/school-building.png',
            title: 'স্কুল ভবন',
            desc: 'আধুনিক একাডেমিক ভবন যেখানে শ্রেণি কার্যক্রম, অফিস এবং প্রশাসনিক কার্যক্রম পরিচালিত হয়। চারতলা বিশিষ্ট এই ভবনে আধুনিক সুযোগ-সুবিধা রয়েছে।'
        },
        classroom: {
            image: 'images/classroom.png',
            title: 'ক্লাসরুম',
            desc: 'উজ্জ্বল ও বাতাসানো ক্লাসরুমে আধুনিক শিক্ষা পদ্ধতিতে পাঠদান করা হয়। মাল্টিমিডিয়া প্রজেক্টর এবং ডিজিটাল বোর্ডের সুবিধা রয়েছে।'
        },
        playground: {
            image: 'images/playground.png',
            title: 'খেলার মাঠ',
            desc: 'বিশাল ক্রীড়া মাঠে ফুটবল, ক্রিকেট, ভলিবল সহ বিভিন্ন খেলার সুযোগ রয়েছে। বার্ষিক ক্রীড়া প্রতিযোগিতা এই মাঠে অনুষ্ঠিত হয়।'
        },
        students: {
            image: 'images/students.png',
            title: 'শিক্ষার্থীগণ',
            desc: 'আমাদের মেধাবী শিক্ষার্থীরা বিভিন্ন জাতীয় ও আন্তর্জাতিক প্রতিযোগিতায় সাফল্য অর্জন করেছে। বুয়েট, মেডিকেল ও বিশ্ববিদ্যালয়ে ভর্তির সুযোগ পাচ্ছে।'
        }
    };
    
    tourCards.forEach(card => {
        card.addEventListener('click', () => {
            const tourId = card.getAttribute('data-tour');
            const data = tourData[tourId];
            
            if (data) {
                modalImage.src = data.image;
                modalTitle.textContent = data.title;
                modalDesc.textContent = data.desc;
                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    if (closeModal) {
        closeModal.addEventListener('click', closeTourModal);
    }
    
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeTourModal();
            }
        });
    }
    
    function closeTourModal() {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// =============================================
// Gallery Filter & Modal
// =============================================
function initGallery() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const galleryModal = document.getElementById('galleryModal');
    const galleryModalImage = document.getElementById('galleryModalImage');
    const closeGallery = document.getElementById('closeGallery');
    
    // Filter functionality
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Filter items
            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
    
    // Gallery modal
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            if (img) {
                galleryModalImage.src = img.src;
                galleryModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    if (closeGallery) {
        closeGallery.addEventListener('click', closeGalleryModal);
    }
    
    if (galleryModal) {
        galleryModal.addEventListener('click', (e) => {
            if (e.target === galleryModal) {
                closeGalleryModal();
            }
        });
    }
    
    function closeGalleryModal() {
        galleryModal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// =============================================
// Contact Form
// =============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Simple validation
            if (!name || !email || !subject || !message) {
                showNotification('অনুগ্রহ করে সকল তথ্য পূরণ করুন।', 'error');
                return;
            }
            
            // Simulate form submission
            showNotification('আপনার মেসেজ সফলভাবে পাঠানো হয়েছে। ধন্যবাদ!', 'success');
            form.reset();
        });
    }
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button class="notification-close">&times;</button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#4CAF50' : '#F44336'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 3000;
        display: flex;
        align-items: center;
        gap: 1rem;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// =============================================
// Chatbot
// =============================================
function initChatbot() {
    const chatbot = document.getElementById('chatbot');
    const toggle = document.getElementById('chatbotToggle');
    const closeBtn = document.getElementById('chatbotClose');
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const messagesContainer = document.getElementById('chatbotMessages');
    const quickBtns = document.querySelectorAll('.quick-btn');
    
    const responses = {
        'ভর্তি কিভাবে করবো': 'ভর্তি সংক্রান্ত তথ্যের জন্য অনুগ্রহ করে স্কুল অফিসে যোগাযোগ করুন অথবা ভর্তি সহায়ক বিভাগ দেখুন। ভর্তি সময়কাল: ডিসেম্বর - জানুয়ারি।',
        'স্কুল কখন শুরু হয়': 'স্কুল সকাল ৯টায় শুরু হয় এবং বিকাল ৩:৩০ এ শেষ হয়। অফিস সময়: সকাল ৯:০০ - বিকাল ৪:০০ (শুক্রবার বন্ধ)।',
        'স্কুল কোথায়': 'আমাদের স্কুলের ঠিকানা: স্বরূপকাঠি (নেসারাবাদ), পিরোজপুর, বরিশাল, বাংলাদেশ - ৮৫২০।',
        'ফোন নম্বর কি': 'আমাদের যোগাযোগ নম্বর: ০১৭১০-৭৮২১২১। ইমেইল: swarupkatipilot@gmail.com',
        'পরীক্ষার সময়সূচি': 'পরীক্ষার সময়সূচির জন্য নোটিশ বোর্ড দেখুন অথবা স্কুল অফিসে যোগাযোগ করুন।',
        'ফলাফল': 'পরীক্ষার ফলাফল স্কুল নোটিশ বোর্ডে এবং অফিসিয়াল ওয়েবসাইটে প্রকাশিত হয়।',
        'ছুটি': 'সরকারি ছুটির তালিকা অনুযায়ী স্কুল বন্ধ থাকে। বিশেষ ছুটির জন্য নোটিশ বোর্ড দেখুন।',
        'শিক্ষক': 'আমাদের বিদ্যালয়ে ৪৫+ অভিজ্ঞ শিক্ষক রয়েছেন। শিক্ষকবৃন্দ বিভাগে বিস্তারিত দেখুন।',
        'default': 'দুঃখিত, আমি এই প্রশ্নের উত্তর দিতে পারছি না। অনুগ্রহ করে স্কুল অফিসে যোগাযোগ করুন: ০১৭১০-৭৮২১২১'
    };
    
    // Toggle chatbot
    if (toggle) {
        toggle.addEventListener('click', () => {
            chatbot.classList.toggle('active');
        });
    }
    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            chatbot.classList.remove('active');
        });
    }
    
    // Send message
    function sendMessage() {
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Get bot response
        setTimeout(() => {
            const response = getResponse(message);
            addMessage(response, 'bot');
        }, 500);
    }
    
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `${type}-message`;
        messageDiv.innerHTML = `<span>${text}</span>`;
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    function getResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        for (const key in responses) {
            if (lowerMessage.includes(key.toLowerCase()) || key.toLowerCase().includes(lowerMessage)) {
                return responses[key];
            }
        }
        
        // Check for keywords
        if (lowerMessage.includes('ভর্তি') || lowerMessage.includes('এডমিশন')) {
            return responses['ভর্তি কিভাবে করবো'];
        }
        if (lowerMessage.includes('সময়') || lowerMessage.includes('ক্লাস')) {
            return responses['স্কুল কখন শুরু হয়'];
        }
        if (lowerMessage.includes('ঠিকানা') || lowerMessage.includes('কোথায়') || lowerMessage.includes('লোকেশন')) {
            return responses['স্কুল কোথায়'];
        }
        if (lowerMessage.includes('ফোন') || lowerMessage.includes('মোবাইল') || lowerMessage.includes('যোগাযোগ')) {
            return responses['ফোন নম্বর কি'];
        }
        if (lowerMessage.includes('পরীক্ষা')) {
            return responses['পরীক্ষার সময়সূচি'];
        }
        if (lowerMessage.includes('ফল')) {
            return responses['ফলাফল'];
        }
        if (lowerMessage.includes('ছুটি')) {
            return responses['ছুটি'];
        }
        if (lowerMessage.includes('শিক্ষক') || lowerMessage.includes('টিচার')) {
            return responses['শিক্ষক'];
        }
        
        return responses['default'];
    }
    
    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }
    
    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
    
    // Quick questions
    quickBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const question = btn.getAttribute('data-question');
            chatInput.value = question;
            sendMessage();
        });
    });
}

// =============================================
// Scroll to Top
// =============================================
function initScrollToTop() {
    const scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });
        
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

// =============================================
// Countdown Timer
// =============================================
function initCountdown() {
    const daysEl = document.getElementById('days');
    const hoursEl = document.getElementById('hours');
    const minutesEl = document.getElementById('minutes');
    const secondsEl = document.getElementById('seconds');
    
    if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;
    
    // Set event date (example: 15th February 2025)
    const eventDate = new Date('2025-02-15T09:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const distance = eventDate - now;
        
        if (distance < 0) {
            daysEl.textContent = '০০';
            hoursEl.textContent = '০০';
            minutesEl.textContent = '০০';
            secondsEl.textContent = '০০';
            return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        daysEl.textContent = convertToBanglaNumber(days.toString().padStart(2, '0'));
        hoursEl.textContent = convertToBanglaNumber(hours.toString().padStart(2, '0'));
        minutesEl.textContent = convertToBanglaNumber(minutes.toString().padStart(2, '0'));
        secondsEl.textContent = convertToBanglaNumber(seconds.toString().padStart(2, '0'));
    }
    
    updateCountdown();
    setInterval(updateCountdown, 1000);
}

// =============================================
// Smooth Scroll
// =============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// =============================================
// Animation on Scroll
// =============================================
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, { threshold: 0.1 });
    
    elements.forEach(element => observer.observe(element));
};

// Initialize animation on scroll
document.addEventListener('DOMContentLoaded', animateOnScroll);

// =============================================
// Keyboard Navigation
// =============================================
document.addEventListener('keydown', (e) => {
    // Close modals with Escape key
    if (e.key === 'Escape') {
        const tourModal = document.getElementById('tourModal');
        const galleryModal = document.getElementById('galleryModal');
        const chatbot = document.getElementById('chatbot');
        
        if (tourModal && tourModal.classList.contains('active')) {
            tourModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        if (galleryModal && galleryModal.classList.contains('active')) {
            galleryModal.classList.remove('active');
            document.body.style.overflow = '';
        }
        
        if (chatbot && chatbot.classList.contains('active')) {
            chatbot.classList.remove('active');
        }
    }
});

// =============================================
// Add CSS animation styles dynamically
// =============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }
`;
document.head.appendChild(style);
