// ===================================
// 헬리오스(주) 투자 랜딩페이지 JavaScript
// ===================================

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functions
    initScrollAnimations();
    initCounters();
    initExitChart();
    initSmoothScroll();
    initHeaderScroll();
    initContactForm();
    initMobileMenu();
});

// ===================================
// Scroll Animations
// ===================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(20px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(section);
    });
}

// ===================================
// Number Counters with Animation
// ===================================
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observerOptions = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                animateCounter(entry.target);
                entry.target.classList.add('counted');
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseFloat(element.getAttribute('data-target'));
    const duration = 2000; // 2 seconds
    const step = target / (duration / 16); // 60fps
    let current = 0;

    const updateCounter = () => {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current);
            requestAnimationFrame(updateCounter);
        } else {
            // Format final number
            if (target % 1 !== 0) {
                element.textContent = target.toFixed(1);
            } else {
                element.textContent = target;
            }
        }
    };

    updateCounter();
}

// ===================================
// Exit Chart (Chart.js)
// ===================================
function initExitChart() {
    const ctx = document.getElementById('exitChart');
    if (!ctx) return;

    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['엔젤 투자자', '브릿지 투자자', '시리즈 A 투자자', 'ESOP', '창업자'],
            datasets: [{
                label: '회수금액 (억 원)',
                data: [275, 257, 171, 233, 2100],
                backgroundColor: [
                    'rgba(255, 215, 0, 0.9)',  // 엔젤 투자자 - 금색 강조
                    'rgba(0, 153, 255, 0.8)',
                    'rgba(0, 170, 102, 0.8)',
                    'rgba(255, 193, 7, 0.8)',
                    'rgba(156, 39, 176, 0.8)'
                ],
                borderColor: [
                    'rgba(218, 165, 32, 1)',   // 엔젤 투자자 - 진한 금색 테두리
                    'rgba(0, 153, 255, 1)',
                    'rgba(0, 170, 102, 1)',
                    'rgba(255, 193, 7, 1)',
                    'rgba(156, 39, 176, 1)'
                ],
                borderWidth: [3, 2, 2, 2, 2]  // 엔젤 투자자만 두꺼운 테두리
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                },
                title: {
                    display: true,
                    text: '3,000억 원 M&A 시 투자자별 회수금액',
                    font: {
                        size: 16,
                        weight: 'bold'
                    },
                    padding: {
                        top: 10,
                        bottom: 30
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            let label = context.dataset.label || '';
                            if (label) {
                                label += ': ';
                            }
                            if (context.parsed.y !== null) {
                                label += context.parsed.y + '억 원';
                            }
                            
                            // 엔젤 투자자에게 특별 메시지 추가
                            if (context.dataIndex === 0) {
                                return [
                                    label,
                                    '🏆 최고 수익률!',
                                    '💎 지금 투자하세요!'
                                ];
                            }
                            
                            return label;
                        },
                        title: function(context) {
                            let title = context[0].label || '';
                            // 엔젤 투자자 강조
                            if (context[0].dataIndex === 0) {
                                title = '⭐ ' + title + ' (현재 모집 중)';
                            }
                            return title;
                        }
                    },
                    backgroundColor: function(context) {
                        // 엔젤 투자자 툴팁 배경색 금색
                        if (context.tooltip.dataPoints[0].dataIndex === 0) {
                            return 'rgba(255, 215, 0, 0.95)';
                        }
                        return 'rgba(0, 0, 0, 0.8)';
                    },
                    titleColor: function(context) {
                        // 엔젤 투자자 툴팁 제목 색상
                        if (context.tooltip.dataPoints[0].dataIndex === 0) {
                            return '#000';
                        }
                        return '#fff';
                    },
                    bodyColor: function(context) {
                        // 엔젤 투자자 툴팁 본문 색상
                        if (context.tooltip.dataPoints[0].dataIndex === 0) {
                            return '#000';
                        }
                        return '#fff';
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return value + '억';
                        }
                    },
                    title: {
                        display: true,
                        text: '회수금액 (억 원)',
                        font: {
                            weight: 'bold'
                        }
                    }
                },
                x: {
                    ticks: {
                        font: {
                            size: 11
                        }
                    }
                }
            }
        }
    });
}

// ===================================
// Revenue Tabs
// ===================================
function showRevenueTab(tabName) {
    // Hide all content
    document.querySelectorAll('.revenue-content').forEach(content => {
        content.classList.remove('active');
    });
    
    // Remove active from all buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    
    // Show selected content
    document.getElementById(tabName).classList.add('active');
    
    // Add active to clicked button
    event.target.closest('.tab-btn').classList.add('active');
}

// ===================================
// Smooth Scroll
// ===================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const headerOffset = 70;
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

// Scroll helper functions
function scrollToContact() {
    document.getElementById('contact').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

function scrollToLounge() {
    document.getElementById('lounge').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// ===================================
// Header Scroll Effect
// ===================================
function initHeaderScroll() {
    const header = document.getElementById('header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            header.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
            return;
        }

        if (currentScroll > lastScroll) {
            // Scrolling down
            header.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            header.style.transform = 'translateY(0)';
            header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }

        lastScroll = currentScroll;
    });
}

// ===================================
// FAQ Accordion
// ===================================
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');

    // Close all FAQ items
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });

    // Open clicked item if it wasn't active
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ===================================
// Contact Form
// ===================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            phone: document.getElementById('phone').value,
            email: document.getElementById('email').value,
            option: document.getElementById('option').value,
            message: document.getElementById('message').value
        };

        // Validate
        if (!formData.name || !formData.phone) {
            alert('필수 항목을 모두 입력해주세요.');
            return;
        }

        // Create email body
        const emailBody = `
투자 문의가 접수되었습니다.

■ 성함: ${formData.name}
■ 연락처: ${formData.phone}
■ 이메일: ${formData.email || '미입력'}
■ 관심 투자 옵션: ${getOptionText(formData.option)}
■ 문의 내용:
${formData.message || '없음'}

---
이 문의는 헬리오스(주) 투자 랜딩페이지에서 자동으로 생성되었습니다.
        `.trim();

        // Create mailto link
        const mailtoLink = `mailto:skwjddnr1001@gmail.com?subject=[헬리오스 투자 문의] ${formData.name}님&body=${encodeURIComponent(emailBody)}`;

        // Open email client
        window.location.href = mailtoLink;

        // Show success message
        alert('문의 내용이 메일로 전송됩니다.\n이메일 클라이언트를 확인해주세요.');

        // Reset form
        form.reset();
    });
}

function getOptionText(value) {
    const options = {
        'optionA': '옵션 A (안정형 - 130% 확정수익)',
        'optionB': '옵션 B (현금흐름형 - 월 이자)',
        'optionC': '옵션 C (성장형 - 주식전환)',
        'lounge': '라운지 투자 문의',
        'etc': '기타'
    };
    return options[value] || '미선택';
}

// ===================================
// Contact Modal
// ===================================
function openContactModal(option) {
    const modal = document.getElementById('contactModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    const optionInfo = {
        '옵션 A': {
            title: '옵션 A (안정형) 투자 문의',
            desc: '130% 확정 수익 상품에 대한 상세 정보를 받아보세요.'
        },
        '옵션 B': {
            title: '옵션 B (현금흐름형) 투자 문의',
            desc: '월 666만원 이자 수령 상품에 대한 상세 정보를 받아보세요.'
        },
        '옵션 C': {
            title: '옵션 C (성장형) 투자 문의',
            desc: '주식전환 + 무제한 수익 상품에 대한 상세 정보를 받아보세요.'
        }
    };

    const info = optionInfo[option] || {
        title: '투자 문의',
        desc: '헬리오스 투자에 대한 상세 정보를 받아보세요.'
    };

    modalTitle.textContent = info.title;
    modalDesc.textContent = info.desc;
    modal.classList.add('active');
}

function closeContactModal() {
    const modal = document.getElementById('contactModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
document.getElementById('contactModal')?.addEventListener('click', function(e) {
    if (e.target === this) {
        closeContactModal();
    }
});

// ===================================
// Mobile Menu Toggle
// ===================================
function toggleMobileMenu() {
    const navLinks = document.querySelector('.nav-links');
    const isOpen = navLinks.style.display === 'flex';

    if (isOpen) {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '70px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.flexDirection = 'column';
        navLinks.style.backgroundColor = 'white';
        navLinks.style.padding = '1rem';
        navLinks.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    }
}

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) {
            const navLinks = document.querySelector('.nav-links');
            navLinks.style.display = 'none';
        }
    });
});

// ===================================
// Floating Button Scroll Behavior
// ===================================
window.addEventListener('scroll', () => {
    const floatingBtn = document.querySelector('.floating-contact');
    const footer = document.querySelector('.footer');
    
    if (!floatingBtn || !footer) return;

    const footerTop = footer.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (footerTop < windowHeight) {
        floatingBtn.style.opacity = '0';
        floatingBtn.style.pointerEvents = 'none';
    } else {
        floatingBtn.style.opacity = '1';
        floatingBtn.style.pointerEvents = 'auto';
    }
});

// ===================================
// Utility Functions
// ===================================

// Format number with commas
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// Detect mobile device
function isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

// Get URL parameters
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// ===================================
// Console Welcome Message
// ===================================
console.log('%c헬리오스(주) 투자 랜딩페이지', 'font-size: 20px; font-weight: bold; color: #0066cc;');
console.log('%c세계 최초 AI 홈 헬스케어 로봇 | DePIN 네트워크', 'font-size: 14px; color: #00aa66;');
console.log('%c투자 문의: skwjddnr1001@gmail.com | 010-3636-8085', 'font-size: 12px; color: #666;');

// ===================================
// Performance Monitoring (Optional)
// ===================================
if (window.performance && window.performance.timing) {
    window.addEventListener('load', () => {
        setTimeout(() => {
            const perfData = window.performance.timing;
            const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart;
            console.log(`Page Load Time: ${pageLoadTime}ms`);
        }, 0);
    });
}