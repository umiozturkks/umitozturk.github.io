// Header’a aşağı kaydırıldığında %50 şeffaflık ekleme
window.addEventListener("scroll", function() {
    const header = document.querySelector("header");
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// Smooth Scroll (Bölümler arası yumuşak geçiş)
document.querySelectorAll('nav ul li a').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        
        window.scrollTo({
            top: targetSection.offsetTop - 80, /* Header büyük olduğu için ayarlandı */
            behavior: 'smooth'
        });
    });
});

document.addEventListener("DOMContentLoaded", function() {
    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".close");

    // 📌 Tüm görselleri seç ve tıklanınca modal'ı aç
    document.querySelectorAll(".gallery-item img").forEach(img => {
        img.addEventListener("click", function() {
            modal.style.display = "flex";
            modalImg.src = this.src;
        });
    });

    // 📌 Kapatma butonuna tıklanınca modal'ı kapat
    closeBtn.addEventListener("click", function() {
        modal.style.display = "none";
    });

    // 📌 Modal dışında bir yere tıklanınca kapansın
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});

// 🚀 Sosyal Medya Carousel Fonksiyonu (Yayılmış Stack Tarzı)
let currentIndex = 0;

function updateStack() {
    const scrollContainer = document.getElementById('socialMediaScroll');
    const items = scrollContainer.querySelectorAll('.sosyal-medya-item');
    const totalItems = items.length;
    
    items.forEach((item, index) => {
        // Tüm sınıfları temizle
        item.classList.remove('active');
        
        // Aktif item'dan uzaklığı hesapla
        let distance = index - currentIndex;
        
        // Döngüsel mesafe hesaplama
        if (distance > totalItems / 2) {
            distance -= totalItems;
        } else if (distance < -totalItems / 2) {
            distance += totalItems;
        }
        
        // Pozisyona göre stil uygula
        if (distance === 0) {
            // Aktif (ortada, en üstte)
            item.classList.add('active');
            item.style.zIndex = '10';
            item.style.opacity = '1';
            item.style.transform = 'translateX(0) scale(1) rotateY(0deg)';
            item.style.filter = 'blur(0) brightness(1)';
        } else if (distance < 0) {
            // Sol taraf (önceki görseller)
            const offset = Math.abs(distance);
            item.style.zIndex = 10 - offset;
            item.style.opacity = Math.max(0.4, 1 - offset * 0.2);
            item.style.transform = `translateX(-${offset * 180}px) scale(${1 - offset * 0.1}) rotateY(15deg)`;
            item.style.filter = `blur(${offset * 1}px) brightness(0.8)`;
        } else {
            // Sağ taraf (sonraki görseller)
            const offset = distance;
            item.style.zIndex = 10 - offset;
            item.style.opacity = Math.max(0.4, 1 - offset * 0.2);
            item.style.transform = `translateX(${offset * 180}px) scale(${1 - offset * 0.1}) rotateY(-15deg)`;
            item.style.filter = `blur(${offset * 1}px) brightness(0.8)`;
        }
    });
}

function scrollCarousel(direction) {
    const scrollContainer = document.getElementById('socialMediaScroll');
    const items = scrollContainer.querySelectorAll('.sosyal-medya-item');
    const totalItems = items.length;
    
    // Yeni index hesapla
    currentIndex += direction;
    
    // Döngüsel sınır kontrolü
    if (currentIndex < 0) {
        currentIndex = totalItems - 1;
    } else if (currentIndex >= totalItems) {
        currentIndex = 0;
    }
    
    // Stack'i güncelle
    updateStack();
}

// Sayfa yüklendiğinde stack'i başlat
window.addEventListener('load', function() {
    const scrollContainer = document.getElementById('socialMediaScroll');
    if (scrollContainer) {
        const items = scrollContainer.querySelectorAll('.sosyal-medya-item');
        
        if (items.length > 0) {
            currentIndex = 0;
            updateStack();
            
            // Instagram embed'lerini yükle
            if (window.instgrm) {
                window.instgrm.Embeds.process();
            }
        }
    }
});

// Instagram embed script yüklendiğinde carousel'i yeniden ayarla
window.addEventListener('message', function(e) {
    if (e.origin === 'https://www.instagram.com') {
        // Instagram embed'i yüklendiğinde carousel boyutlarını güncelle
        setTimeout(updateStack, 500);
    }
});

// Instagram Embed'leri Yükle ve İşle
window.addEventListener('load', function() {
    // Instagram embed script'i yüklendiyse işle
    if (window.instgrm) {
        instgrm.Embeds.process();
    }
    
    // Carousel varsa güncelle
    const scrollContainer = document.getElementById('socialMediaScroll');
    if (scrollContainer && typeof updateStack === 'function') {
        setTimeout(function() {
            updateStack();
        }, 2000);
    }
});

// Instagram embed'ler yüklendiğinde tekrar kontrol et - daha uzun süre bekle
setTimeout(function() {
    if (window.instgrm) {
        window.instgrm.Embeds.process();
    }
}, 2000);

// Ek kontrol - script yüklenmesini bekle
setTimeout(function() {
    if (window.instgrm) {
        window.instgrm.Embeds.process();
    }
}, 5000);

// 📊 Instagram Stats Counter Animation
function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target.toLocaleString();
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start).toLocaleString();
        }
    }, 16);
}

// Stats sayaçlarını başlat
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px'
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = document.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const target = parseInt(stat.getAttribute('data-target'));
                animateCounter(stat, target);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, observerOptions);

const statsContainer = document.querySelector('.instagram-stats-container');
if (statsContainer) {
    statsObserver.observe(statsContainer);
}

// 🎯 Instagram Filters
const filterButtons = document.querySelectorAll('.filter-btn');
const instagramItems = document.querySelectorAll('.instagram-content-item');

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        filterButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');
        
        const filterValue = button.getAttribute('data-filter');
        
        instagramItems.forEach(item => {
            if (filterValue === 'all') {
                item.style.display = 'flex';
                setTimeout(() => {
                    item.style.opacity = '1';
                    item.style.transform = 'scale(1)';
                }, 10);
            } else {
                const itemCategory = item.getAttribute('data-category');
                if (itemCategory === filterValue) {
                    item.style.display = 'flex';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            }
        });
    });
});

// Filter animasyon için CSS transition ekle
instagramItems.forEach(item => {
    item.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
});

