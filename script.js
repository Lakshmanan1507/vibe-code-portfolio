// Roles for Typewriter/Fade effect
const roles = [
    "Java Developer",
    "Fullstack Developer",
    "Front End Developer",
    "Back End Developer"
];

let roleIndex = 0;
const roleElement = document.getElementById('role-text');

function changeRole() {
    roleElement.classList.add('fade-out');
    
    setTimeout(() => {
        roleIndex = (roleIndex + 1) % roles.length;
        roleElement.textContent = roles[roleIndex];
        
        roleElement.classList.remove('fade-out');
        roleElement.classList.add('fade-in');
    }, 500); 
}

// Set interval to 5 secs
setInterval(changeRole, 5000);

// Skills Data representing requested structure
const skillsData = {
    "Programming Language": [
        { name: "Java", rating: 4.8 },
        { name: "Python", rating: 4 },
        { name: "JS", rating: 4 }
    ],
    "Front End Technology": [
        { name: "HTML5", rating: 5 },
        { name: "CSS3", rating: 5 },
        { name: "React", rating: 4 }
    ],
    "Frameworks and Library": [
        { name: "Spring", rating: 3.8 },
        { name: "Hibernate", rating: 4 },
        { name: "JDBC", rating: 4 }
    ],
    "Database": [
        { name: "SQL", rating: 4.5 },
        { name: "MongoDB", rating: 4.3 }
    ],
    "Tools": [
        { name: "Git and GitHub", rating: 4 },
        { name: "VS Code", rating: 5 },
        { name: "Inteliji", rating: 4 }
    ],
    "AI": [
        { name: "Prompt Engineering", rating: 3.8 },
        { name: "n8n", rating: 4 }
    ]
};

// Function to render functional star rating HTML
const renderStars = (rating) => {
    let starsHtml = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            // Full star
            starsHtml += `<span class="star" style="color: var(--primary-color);">★</span>`;
        } else if (i - rating < 1 && i - rating > 0) {
            // Fractional star
            const percent = (1 - (i - rating)) * 100;
            starsHtml += `<span class="star">★<span class="star-inner" style="width: ${percent}%;">★</span></span>`;
        } else {
            // Empty star
            starsHtml += `<span class="star">★</span>`;
        }
    }
    return starsHtml;
};

// Generate Skill Cards dynamically
const skillsContainer = document.getElementById('skills-container');

Object.entries(skillsData).forEach(([category, skills]) => {
    // Parent Card
    const categoryDiv = document.createElement('div');
    categoryDiv.className = 'skill-category';
    
    const categoryTitle = document.createElement('h3');
    categoryTitle.textContent = category;
    categoryDiv.appendChild(categoryTitle);
    
    // Skills List inside Card
    skills.forEach(skill => {
        const skillItem = document.createElement('div');
        skillItem.className = 'skill-item';
        
        // Use generic placeholders configured nicely for tech icons
        const encodedName = encodeURIComponent(skill.name);
        // We use black/orange combo for icons
        const iconUrl = `https://ui-avatars.com/api/?name=${encodedName}&background=000&color=ff7b00&rounded=true&bold=true&size=64`;

        skillItem.innerHTML = `
            <div class="skill-header">
                <span class="skill-name">
                    <img src="${iconUrl}" alt="${skill.name}">
                    ${skill.name}
                </span>
                <span class="skill-rating">${skill.rating}/5</span>
            </div>
            <div class="stars">
                ${renderStars(skill.rating)}
            </div>
        `;
        categoryDiv.appendChild(skillItem);
    });
    
    skillsContainer.appendChild(categoryDiv);
});

// Form Submission Logic using Web3Forms
const hireForm = document.getElementById('hire-form');
if (hireForm) {
    hireForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const accessKey = document.getElementById('web3forms_key')?.value;
        if (!accessKey || accessKey === "YOUR_ACCESS_KEY_HERE") {
            alert("To receive emails, please replace 'YOUR_ACCESS_KEY_HERE' in index.html with your free Web3Forms access key.");
            return;
        }

        const submitBtn = hireForm.querySelector('.submit-btn');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Sending...';
        
        const formData = new FormData(hireForm);
        
        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            const data = await response.json();
            
            if (data.success) {
                alert("Message sent successfully directly to your inbox!");
                hireForm.reset();
            } else {
                alert("Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error("Error:", error);
            alert("Error sending message.");
        } finally {
            submitBtn.textContent = originalText;
        }
    });
}
