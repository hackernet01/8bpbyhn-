const defaultPlans = [
    { id: 1, name: "Basic Hack", price: "$10 / 1000 PKR", features: ["Aim Assist", "Anti-Ban (7 Days)", "Basic Support"] },
    { id: 2, name: "Pro Hack", price: "$25 / 2500 PKR", features: ["Aim Assist + Extended", "Anti-Ban (30 Days)", "Priority Support", "Unlimited Coins"] },
    { id: 3, name: "Legendary Hack", price: "$50 / 5000 PKR", features: ["All Pro Features", "Lifetime Anti-Ban", "24/7 VIP Support", "Exclusive Cue Unlock"] }
];

let plans = JSON.parse(localStorage.getItem('plans')) || defaultPlans;

function renderPlans() {
    const container = document.getElementById('plansContainer');
    if(!container) return;
    container.innerHTML = '';
    plans.forEach(plan => {
        let featuresHTML = plan.features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('');
        const card = document.createElement('div');
        card.className = 'plan-card';
        card.innerHTML = `
            <h3>${plan.name}</h3>
            <div class="price">${plan.price}</div>
            <ul>${featuresHTML}</ul>
            <button class="btn btn-primary" onclick="contactWhatsApp('${plan.name}')">Buy Now</button>
        `;
        container.appendChild(card);
    });
}

function contactWhatsApp(planName) {
    const phone = "923142033347";
    const message = `Hello HackerNet 😈, I want to purchase the ${planName} plan. Please guide me.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// Login Form Logic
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

            // EmailJS Send (Agar aap EmailJS use kar rahe hain toh yahan IDs daalein)
            const templateParams = { name: name, email: email, ip: userIP, time: time };

            // Agar EmailJS nahi use kar rahe toh yeh line hata dein aur direct saveUserData call karein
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
            saveUserData(name, email, "Unknown", new Date().toLocaleString());
        });
    });
}

function saveUserData(name, email, ip, time) {
    // Local Storage mein save karna
    let users = JSON.parse(localStorage.getItem('users')) || [];
    users.push({ name, email, ip, time });
    localStorage.setItem('users', JSON.stringify(users));

    // Website show karna aur login screen hide karna
    document.getElementById('loginScreen').classList.add('hidden');
    document.getElementById('mainWebsite').classList.remove('hidden');

    // WhatsApp Redirect
    contactWhatsApp("General Inquiry");
}

document.addEventListener('DOMContentLoaded', renderPlans);