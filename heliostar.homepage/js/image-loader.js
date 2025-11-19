// ===================================
// Image Loading & Error Handling
// 이미지 로딩 및 에러 처리
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    initImageLoading();
});

/**
 * 이미지 로딩 초기화
 */
function initImageLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    images.forEach(img => {
        // 로딩 상태 표시
        const container = img.closest('.lounge-image, .gallery-item');
        if (container) {
            container.classList.add('loading');
        }
        
        // 이미지 로드 성공
        img.addEventListener('load', function() {
            this.classList.add('loaded', 'fade-in');
            if (container) {
                container.classList.remove('loading');
            }
        });
        
        // 이미지 로드 실패
        img.addEventListener('error', function() {
            console.warn('이미지 로드 실패:', this.src);
            if (container) {
                container.classList.remove('loading');
                container.classList.add('error');
            }
            
            // Fallback: 대체 이미지 시도
            const fallbackUrl = this.getAttribute('data-fallback');
            if (fallbackUrl && this.src !== fallbackUrl) {
                console.log('대체 이미지 로드 시도:', fallbackUrl);
                this.src = fallbackUrl;
            } else {
                // 완전히 실패 - 숨김 처리
                this.style.display = 'none';
            }
        });
        
        // 이미지가 이미 로드되어 있는 경우 (캐시)
        if (img.complete && img.naturalHeight !== 0) {
            img.classList.add('loaded');
            if (container) {
                container.classList.remove('loading');
            }
        }
    });
}

/**
 * 이미지 URL 유효성 검사
 */
function validateImageUrl(url) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(true);
        img.onerror = () => reject(false);
        img.src = url;
    });
}

/**
 * 이미지 프리로드 (선택적 사용)
 */
function preloadImages(urls) {
    return Promise.all(
        urls.map(url => validateImageUrl(url))
    );
}

/**
 * 이미지 지연 로딩 (Intersection Observer)
 */
function initLazyLoading() {
    // Intersection Observer 지원 확인
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    const src = img.getAttribute('data-src');
                    
                    if (src) {
                        img.src = src;
                        img.removeAttribute('data-src');
                    }
                    
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px',
            threshold: 0.01
        });
        
        // data-src 속성을 가진 이미지들을 관찰
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        // Fallback: 즉시 모든 이미지 로드
        document.querySelectorAll('img[data-src]').forEach(img => {
            img.src = img.getAttribute('data-src');
            img.removeAttribute('data-src');
        });
    }
}

/**
 * 이미지 리사이징 (반응형)
 */
function handleImageResize() {
    const images = document.querySelectorAll('.lounge-image img, .gallery-item img');
    
    images.forEach(img => {
        // 원본 비율 유지
        img.style.aspectRatio = 'auto';
        
        // 컨테이너에 맞춤
        const container = img.parentElement;
        if (container) {
            const containerWidth = container.offsetWidth;
            const containerHeight = container.offsetHeight;
            
            // 이미지 크기 조정
            if (img.naturalWidth && img.naturalHeight) {
                const imgRatio = img.naturalWidth / img.naturalHeight;
                const containerRatio = containerWidth / containerHeight;
                
                if (imgRatio > containerRatio) {
                    img.style.width = 'auto';
                    img.style.height = '100%';
                } else {
                    img.style.width = '100%';
                    img.style.height = 'auto';
                }
            }
        }
    });
}

// 윈도우 리사이즈 이벤트
window.addEventListener('resize', () => {
    clearTimeout(window.resizeTimer);
    window.resizeTimer = setTimeout(handleImageResize, 250);
});

/**
 * 이미지 에러 로깅
 */
function logImageErrors() {
    const failedImages = [];
    
    document.querySelectorAll('img').forEach(img => {
        if (!img.complete || img.naturalHeight === 0) {
            failedImages.push({
                src: img.src,
                alt: img.alt
            });
        }
    });
    
    if (failedImages.length > 0) {
        console.group('이미지 로딩 실패');
        failedImages.forEach(img => {
            console.warn(`ALT: ${img.alt}, URL: ${img.src}`);
        });
        console.groupEnd();
    }
}

// 페이지 로드 완료 후 에러 체크
window.addEventListener('load', () => {
    setTimeout(logImageErrors, 2000);
});
