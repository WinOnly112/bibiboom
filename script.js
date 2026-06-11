// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            this.classList.add('active');
        }
    });
});

// Demo greeting function
function greet() {
    const input = document.getElementById('demoInput').value.trim();
    const output = document.getElementById('demoOutput');
    
    if (!input) {
        output.textContent = '请输入你的名字 👋';
        output.style.color = '#e74c3c';
        return;
    }
    
    const greetings = [
        `你好 ${input}! 👋 欢迎来到 Bibiboom!`,
        `${input}，很高兴见到你！😊`,
        `${input}，你很棒！⭐`,
        `欢迎 ${input} 加入我们的网站！🎉`,
        `${input}，祝你有美好的一天！✨`
    ];
    
    const randomGreeting = greetings[Math.floor(Math.random() * greetings.length)];
    output.textContent = randomGreeting;
    output.style.color = '#2c3e50';
    
    // Add animation
    output.style.animation = 'none';
    setTimeout(() => {
        output.style.animation = 'slideUp 0.5s ease-out';
    }, 10);
}

// Allow Enter key to trigger greeting
document.getElementById('demoInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        greet();
    }
});

// Start demo animation
function startDemo() {
    const demoSection = document.getElementById('demo');
    demoSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    
    // Focus on input
    setTimeout(() => {
        document.getElementById('demoInput').focus();
    }, 500);
}

// Add scroll animation for feature cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideUp 0.6s ease-out';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card').forEach(card => {
    observer.observe(card);
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

console.log('🎉 Bibiboom 网站已加载！');
