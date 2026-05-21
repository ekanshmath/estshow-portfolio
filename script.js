// ===== SMOOTH SCROLLING FOR NAVIGATION LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== NAVBAR BACKGROUND ON SCROLL =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 16px rgba(0, 0, 0, 0.1)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// ===== INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all project cards
document.querySelectorAll('.project-card').forEach((card, index) => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
    observer.observe(card);
});

// Observe contact items
document.querySelectorAll('.contact-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `opacity 0.6s ease ${index * 0.15}s, transform 0.6s ease ${index * 0.15}s`;
    observer.observe(item);
});

// ===== PARALLAX EFFECT FOR FLOATING SHAPES =====
const shapes = document.querySelectorAll('.shape');

window.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX / window.innerWidth;
    const mouseY = e.clientY / window.innerHeight;
    
    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        const x = (mouseX - 0.5) * speed;
        const y = (mouseY - 0.5) * speed;
        
        shape.style.transform = `translate(${x}px, ${y}px)`;
    });
});

// ===== ACTIVE NAVIGATION LINK HIGHLIGHTING =====
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.pageYOffset >= sectionTop - 200) {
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

// ===== TYPING EFFECT FOR HERO SUBTITLE (Optional Enhancement) =====
const subtitle = document.querySelector('.hero-subtitle');
if (subtitle) {
    const text = subtitle.textContent;
    subtitle.textContent = '';
    let index = 0;
    
    function typeWriter() {
        if (index < text.length) {
            subtitle.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typing effect after a short delay
    setTimeout(typeWriter, 500);
}

// ===== PROJECT CARD TILT EFFECT =====
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ===== SCROLL PROGRESS INDICATOR =====
const createScrollProgress = () => {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
        width: 0%;
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);
    
    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (window.pageYOffset / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
};

createScrollProgress();

// ===== CONSOLE MESSAGE =====
console.log('%c🎨 Welcome to EST Show Portfolio! ', 'background: linear-gradient(90deg, #667eea 0%, #764ba2 100%); color: white; padding: 10px 20px; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with ❤️ and creativity', 'color: #667eea; font-size: 14px;');

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s ease';
        document.body.style.opacity = '1';
    }, 100);
});

// ===== DETECT USER'S CURRENT LOCATION =====
const locationElement = document.getElementById('user-location');

if (locationElement) {
    if ('geolocation' in navigator) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const latitude = position.coords.latitude;
                const longitude = position.coords.longitude;
                
                try {
                    const response = await fetch(
                        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=10&addressdetails=1`,
                        {
                            headers: {
                                'User-Agent': 'Portfolio Website'
                            }
                        }
                    );
                    
                    const data = await response.json();
                    const city = data.address.city || data.address.town || data.address.village || data.address.state;
                    const country = data.address.country;
                    
                    if (city && country) {
                        locationElement.textContent = `${city}, ${country}`;
                    } else if (country) {
                        locationElement.textContent = country;
                    } else {
                        locationElement.textContent = 'Location detected';
                    }
                    
                    locationElement.style.animation = 'fadeIn 0.5s ease';
                    
                } catch (error) {
                    console.error('Error fetching location details:', error);
                    locationElement.textContent = 'Location detected';
                }
            },
            (error) => {
                console.error('Geolocation error:', error);
                
                switch(error.code) {
                    case error.PERMISSION_DENIED:
                        locationElement.textContent = 'Location access denied';
                        break;
                    case error.POSITION_UNAVAILABLE:
                        locationElement.textContent = 'Location unavailable';
                        break;
                    case error.TIMEOUT:
                        locationElement.textContent = 'Location request timeout';
                        break;
                    default:
                        locationElement.textContent = 'Unable to detect location';
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0
            }
        );
    } else {
        locationElement.textContent = 'Geolocation not supported';
    }
}

// ===== FETCH YOUTUBE CHANNEL PROFILE PICTURE =====
const youtubeProfilePic = document.getElementById('youtube-profile-pic');

if (youtubeProfilePic) {
    const channelUrl = 'https://youtube.com/@estshow';
    
    async function fetchYouTubeProfile() {
        try {
            const response = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(channelUrl)}&format=json`);
            
            if (response.ok) {
                const data = await response.json();
                if (data.thumbnail_url) {
                    youtubeProfilePic.src = data.thumbnail_url;
                    youtubeProfilePic.alt = data.author_name || 'EST Show';
                    return;
                }
            }
        } catch (error) {
            console.log('Using fallback YouTube profile image');
        }
        
        setFallbackImage();
    }
    
    function setFallbackImage() {
        const canvas = document.createElement('canvas');
        canvas.width = 300;
        canvas.height = 300;
        const ctx = canvas.getContext('2d');
        
        const gradient = ctx.createLinearGradient(0, 0, 300, 300);
        gradient.addColorStop(0, '#ff0000');
        gradient.addColorStop(0.5, '#cc0000');
        gradient.addColorStop(1, '#990000');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, 300, 300);
        
        ctx.fillStyle = 'white';
        ctx.font = 'bold 80px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('EST', 150, 130);
        ctx.font = 'bold 70px Arial';
        ctx.fillText('SHOW', 150, 200);
        
        youtubeProfilePic.src = canvas.toDataURL();
        youtubeProfilePic.alt = 'EST Show';
    }
    
    fetchYouTubeProfile();
}

// ===== FETCH CURRENT WEATHER BASED ON LOCATION =====
const weatherWidget = document.getElementById('weather-widget');
const weatherIcon = document.querySelector('.weather-icon');
const weatherTemp = document.getElementById('weather-temp');
const weatherDesc = document.getElementById('weather-desc');

async function fetchWeather(latitude, longitude) {
    try {
        const response = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&temperature_unit=celsius`
        );
        
        const data = await response.json();
        
        if (data.current_weather) {
            const temp = Math.round(data.current_weather.temperature);
            const weatherCode = data.current_weather.weathercode;
            
            weatherTemp.textContent = `${temp}°C`;
            
            const weatherInfo = getWeatherInfo(weatherCode);
            weatherDesc.textContent = weatherInfo.description;
            weatherIcon.textContent = weatherInfo.icon;
            
            weatherWidget.style.animation = 'slideInLeft 0.6s ease';
        }
    } catch (error) {
        console.error('Error fetching weather:', error);
        weatherTemp.textContent = '--°C';
        weatherDesc.textContent = 'Weather unavailable';
        weatherIcon.textContent = '🌤️';
    }
}

function getWeatherInfo(code) {
    const weatherCodes = {
        0: { description: 'Clear sky', icon: '☀️' },
        1: { description: 'Mainly clear', icon: '🌤️' },
        2: { description: 'Partly cloudy', icon: '⛅' },
        3: { description: 'Overcast', icon: '☁️' },
        45: { description: 'Foggy', icon: '🌫️' },
        48: { description: 'Foggy', icon: '🌫️' },
        51: { description: 'Light drizzle', icon: '🌦️' },
        53: { description: 'Drizzle', icon: '🌧️' },
        55: { description: 'Heavy drizzle', icon: '🌧️' },
        61: { description: 'Light rain', icon: '🌦️' },
        63: { description: 'Rain', icon: '🌧️' },
        65: { description: 'Heavy rain', icon: '🌧️' },
        71: { description: 'Light snow', icon: '🌨️' },
        73: { description: 'Snow', icon: '❄️' },
        75: { description: 'Heavy snow', icon: '❄️' },
        77: { description: 'Snow grains', icon: '❄️' },
        80: { description: 'Light showers', icon: '🌦️' },
        81: { description: 'Showers', icon: '🌧️' },
        82: { description: 'Heavy showers', icon: '🌧️' },
        85: { description: 'Light snow showers', icon: '🌨️' },
        86: { description: 'Snow showers', icon: '❄️' },
        95: { description: 'Thunderstorm', icon: '⛈️' },
        96: { description: 'Thunderstorm with hail', icon: '⛈️' },
        99: { description: 'Thunderstorm with hail', icon: '⛈️' }
    };
    
    return weatherCodes[code] || { description: 'Unknown', icon: '🌤️' };
}

if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
        (position) => {
            const latitude = position.coords.latitude;
            const longitude = position.coords.longitude;
            fetchWeather(latitude, longitude);
        },
        (error) => {
            console.error('Geolocation error:', error);
            weatherTemp.textContent = '--°C';
            weatherDesc.textContent = 'Location access needed';
        }
    );
} else {
    weatherTemp.textContent = '--°C';
    weatherDesc.textContent = 'Geolocation not supported';
}

// Made with Bob
