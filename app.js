
// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('nav-scrolled');
    } else {
        navbar.classList.remove('nav-scrolled');
    }
});

// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', () => {
    const menu = document.getElementById('mobileMenu');
    menu.classList.toggle('hidden');
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            document.getElementById('mobileMenu').classList.add('hidden');
        }
    });
});

// BMI Calculator
function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value) / 100;

    if (!weight || !height || weight <= 0 || height <= 0) {
        alert('Please enter valid values');
        return;
    }

    const bmi = (weight / (height * height)).toFixed(1);
    const resultDiv = document.getElementById('bmiResult');
    const valueDiv = document.getElementById('bmiValue');
    const categoryDiv = document.getElementById('bmiCategory');
    const adviceDiv = document.getElementById('bmiAdvice');

    let category, advice, color;

    if (bmi < 18.5) {
        category = 'Underweight';
        advice = 'Consider a nutrition plan to gain healthy weight.';
        color = 'text-blue-400';
    } else if (bmi < 25) {
        category = 'Normal weight';
        advice = 'Great! Maintain your healthy lifestyle.';
        color = 'text-green-400';
    } else if (bmi < 30) {
        category = 'Overweight';
        advice = 'Consider our cardio programs to reach a healthy weight.';
        color = 'text-yellow-400';
    } else {
        category = 'Obese';
        advice = 'We recommend consulting with our trainers for a personalized plan.';
        color = 'text-red-400';
    }

    valueDiv.textContent = bmi;
    valueDiv.className = `text-4xl font-bold mb-2 ${color}`;
    categoryDiv.textContent = category;
    categoryDiv.className = `text-xl ${color}`;
    adviceDiv.textContent = advice;
    resultDiv.classList.remove('hidden');
    resultDiv.classList.add('animate-fadeInUp');
}

// Contact form
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const message = document.getElementById('formMessage');
    message.textContent = 'Thank you! We will contact you soon.';
    message.className = 'mt-4 text-center text-green-400 animate-fadeInUp';
    message.classList.remove('hidden');
    e.target.reset();
    setTimeout(() => message.classList.add('hidden'), 5000);
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-fadeInUp');
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});
