const defaultPlans = [
    { 
        id: 1, 
        name: "Starter Boost", 
        price: "1,500 PKR", 
        features: [
            "Advanced Aim Assist",
            "Anti-Ban (7 Days)",
            "Auto Cue Selection",
            "Basic Support"
        ] 
    },
    { 
        id: 2, 
        name: "Pro Dominator", 
        price: "3,500 PKR", 
        features: [
            "Perfect Aim & Auto-Shot",
            "Anti-Ban (30 Days)",
            "Long Line Guide (Extended)",
            "Unlimited Coins Generator",
            "Priority 24/7 Support"
        ] 
    },
    { 
        id: 3, 
        name: "Legendary God Mode", 
        price: "7,000 PKR", 
        features: [
            "0% Loss Guarantee (Auto Win)",
            "Lifetime Anti-Ban Protection",
            "All Pro Features Unlocked",
            "Exclusive Cue & Avatar Unlock",
            "VIP Dedicated Support"
        ] 
    }
];

let plans = JSON.parse(localStorage.getItem('plans')) || defaultPlans;

function renderPlans() {
    const container = document.getElementById('plansContainer');
    if(!container) return;
    container.innerHTML = '';
    
    plans.forEach(plan => {
        let featuresHTML = plan.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('');
        
        const card = document.createElement('div');
        card.className = 'plan-card';
        card.innerHTML = `
            <h3>${plan.name}</h3>
            <div class="price">${plan.price}</div>
            <ul>${featuresHTML}</ul>
            <button class="btn btn-primary" onclick="contactWhatsApp('${plan.name}', '${plan.price}')">Purchase Now</button>
        `;
        container.appendChild(card);
    });
}

// WhatsApp function (Sirf purchase par khulega)
function contactWhatsApp(planName, planPrice) {
    const phone = "923142033347";
    const message = `Hello HackerNet 😈,\n\nI want to purchase the *${planName}* plan for *${planPrice}*.\n\nPlease guide me on how to proceed with the payment and setup.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

const loginForm = document.getElementById('loginForm');

if(loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('userName').value;
        const email = document.getElementById('userEmail').value;
        const submitBtn = document.getElementById('submitBtn');
        
        submitBtn.innerText = "Authenticating...";
        submitBtn.disabled = true;

        fetch('https://api.ipify.org?format=json')
        .then(response => response.json())
        .then(data => {
            const userIP = data.ip;
            const time = new Date().toLocaleString();

            const templateParams = { name: name, email: email, ip: userIP, time: time };

            // Agar EmailJS configured hai toh email bhejega
            if(typeof emailjs !== 'undefined' && emailjs.send) {
                emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
                .then(() => {
                    saveUserData(name, email, userIP, time);
                }).catch((err) => {
                    console.log("Email failed, saving locally", err);
                    saveUserData(name, email, userIP, time);
                });
            } else {
                saveUserData(name, email, userIP, time);
            }
        })
        .catch(() => {
            saveUserData(name, email, "Unknown IP", new Date().toLocaleString());
        });
    });
}

// Save data and show website (NO WHATSAPP REDIRECT)
function saveUserData(name, email, ip, time) {
    let users = JSON.parse(localStorage.getItem('users')) || [];
    users.push({ name, email, ip, time });
    localStorage.setItem('users', JSON.stringify(users));

    // Login screen hide, Website show
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainWebsite').classList.remove('hidden');
    window.scrollTo(0, 0);
}

document.addEventListener('DOMContentLoaded', renderPlans);
