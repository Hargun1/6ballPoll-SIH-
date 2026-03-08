// Complete Guide Verification System with Aadhar + OTP
class GuideVerificationSystem {
    constructor() {
        this.guides = this.loadGuides();
        this.certificates = this.loadCertificates();
        this.currentRegistration = {};
        this.generatedOTP = '';
        this.otpTimer = null;
        this.init();
    }

    loadGuides() {
        const stored = localStorage.getItem('jharkhand_guides');
        if (stored) return JSON.parse(stored);
        
        // Pre-loaded guides from various Jharkhand locations
        const defaultGuides = [
            {
                id: this.generateId(),
                name: "Rajesh Kumar Mahato",
                email: "rajesh.netarhat@gmail.com",
                phone: "9234567890",
                aadharNumber: "123456789012",
                aadharPhone: "9234567890",
                location: "Netarhat",
                experience: 8,
                specialization: "Waterfalls & Hills",
                languages: "Hindi, English, Nagpuri, Bengali",
                description: "Expert in Netarhat hill station tours, sunrise/sunset points, and Lodh waterfalls. Specialized in tribal culture.",
                status: 'verified',
                registrationDate: new Date('2024-01-15').toISOString(),
                certificateId: 'CERT-JH-NET001',
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Priya Devi Sinha",
                email: "priya.deoghar@gmail.com",
                phone: "9345678901",
                aadharNumber: "234567890123",
                aadharPhone: "9345678901",
                location: "Deoghar",
                experience: 12,
                specialization: "Religious Tourism",
                languages: "Hindi, English, Santali, Bengali",
                description: "Expert guide for Baidyanath Temple, Nandan Pahar, and religious circuits. Deep knowledge of Hindu mythology.",
                status: 'verified',
                registrationDate: new Date('2023-11-20').toISOString(),
                certificateId: 'CERT-JH-DEO002',
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Amit Singh Dhanbad",
                email: "amit.dhanbad@gmail.com",
                phone: "9456789012",
                aadharNumber: "345678901234",
                aadharPhone: "9456789012",
                location: "Dhanbad",
                experience: 6,
                specialization: "Historical Sites",
                languages: "Hindi, English, Bhojpuri",
                description: "Coal city heritage tours, Maithon Dam, Topchanchi Wildlife Sanctuary. Industrial heritage specialist.",
                status: 'verified',
                registrationDate: new Date('2024-02-10').toISOString(),
                certificateId: 'CERT-JH-DHB003',
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Sunita Kumari Oraon",
                email: "sunita.hazaribag@gmail.com",
                phone: "9567890123",
                aadharNumber: "456789012345",
                aadharPhone: "9567890123",
                location: "Hazaribag",
                experience: 10,
                specialization: "Wildlife & Nature",
                languages: "Hindi, English, Kurukh, Santali",
                description: "Hazaribag National Park expert, wildlife photography tours, Surajkund hot springs specialist.",
                status: 'verified',
                registrationDate: new Date('2023-12-05').toISOString(),
                certificateId: 'CERT-JH-HAZ004',
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Vikash Kumar Singh",
                email: "vikash.ranchi@gmail.com",
                phone: "9678901234",
                aadharNumber: "567890123456",
                aadharPhone: "9678901234",
                location: "Ranchi",
                experience: 7,
                specialization: "Adventure Sports",
                languages: "Hindi, English, Mundari",
                description: "Rock climbing at Rock Garden, adventure sports at Ranchi Lake, trekking expeditions specialist.",
                status: 'verified',
                registrationDate: new Date('2024-01-30').toISOString(),
                certificateId: 'CERT-JH-RAN005',
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Meena Devi Patratu",
                email: "meena.patratu@gmail.com",
                phone: "9789012345",
                aadharNumber: "678901234567",
                aadharPhone: "9789012345",
                location: "Patratu",
                experience: 5,
                specialization: "Waterfalls & Hills",
                languages: "Hindi, English, Ho",
                description: "Patratu Valley tours, dam site visits, boating experiences. Valley ecosystems specialist.",
                status: 'pending',
                registrationDate: new Date('2024-08-15').toISOString(),
                certificateId: null,
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Arjun Munda Rajrappa",
                email: "arjun.rajrappa@gmail.com",
                phone: "9012345678",
                aadharNumber: "901234567890",
                aadharPhone: "9012345678",
                location: "Rajrappa",
                experience: 11,
                specialization: "Religious Tourism",
                languages: "Hindi, English, Mundari, Kurukh",
                description: "Rajrappa Temple tours, Damodar River experiences, religious heritage specialist.",
                status: 'verified',
                registrationDate: new Date('2023-09-25').toISOString(),
                certificateId: 'CERT-JH-RAJ007',
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Kavita Palamu",
                email: "kavita.palamu@gmail.com",
                phone: "9123456789",
                aadharNumber: "012345678901",
                aadharPhone: "9123456789",
                location: "Palamu",
                experience: 7,
                specialization: "Wildlife & Nature",
                languages: "Hindi, English, Kurukh",
                description: "Palamu Tiger Reserve expert, Betla National Park tours, wildlife safari guide.",
                status: 'pending',
                registrationDate: new Date('2024-09-01').toISOString(),
                certificateId: null,
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Suresh Garhwa",
                email: "suresh.garhwa@gmail.com",
                phone: "9234567891",
                aadharNumber: "123456789013",
                aadharPhone: "9234567891",
                location: "Garhwa",
                experience: 6,
                specialization: "Historical Sites",
                languages: "Hindi, English, Bhojpuri",
                description: "Garhwa Fort, ancient historical sites, archaeological tours specialist.",
                status: 'pending',
                registrationDate: new Date('2024-08-25').toISOString(),
                certificateId: null,
                isAadharVerified: true
            },
            {
                id: this.generateId(),
                name: "Deepika Latehar",
                email: "deepika.latehar@gmail.com",
                phone: "9345678902",
                aadharNumber: "234567890124",
                aadharPhone: "9345678902",
                location: "Latehar",
                experience: 4,
                specialization: "Tribal Culture",
                languages: "Hindi, English, Kurukh, Ho",
                description: "Authentic tribal village tours, traditional dance and music performances guide.",
                status: 'verified',
                registrationDate: new Date('2024-03-10').toISOString(),
                certificateId: 'CERT-JH-LAT008',
                isAadharVerified: true
            }
        ];
        
        this.saveGuides(defaultGuides);
        return defaultGuides;
    }

    loadCertificates() {
        const stored = localStorage.getItem('jharkhand_certificates');
        if (stored) return JSON.parse(stored);
        
        const defaultCertificates = [
            {
                id: 'CERT-JH-NET001',
                guideName: 'Rajesh Kumar Mahato',
                guideId: 'guide1',
                location: 'Netarhat',
                specialization: 'Waterfalls & Hills',
                issueDate: new Date('2024-01-20').toISOString(),
                expiryDate: new Date('2025-01-20').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            },
            {
                id: 'CERT-JH-DEO002',
                guideName: 'Priya Devi Sinha',
                guideId: 'guide2',
                location: 'Deoghar',
                specialization: 'Religious Tourism',
                issueDate: new Date('2024-02-15').toISOString(),
                expiryDate: new Date('2025-02-15').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            },
            {
                id: 'CERT-JH-DHB003',
                guideName: 'Amit Singh Dhanbad',
                guideId: 'guide3',
                location: 'Dhanbad',
                specialization: 'Historical Sites',
                issueDate: new Date('2024-01-25').toISOString(),
                expiryDate: new Date('2025-01-25').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            },
            {
                id: 'CERT-JH-HAZ004',
                guideName: 'Sunita Kumari Oraon',
                guideId: 'guide4',
                location: 'Hazaribag',
                specialization: 'Wildlife & Nature',
                issueDate: new Date('2024-03-10').toISOString(),
                expiryDate: new Date('2025-03-10').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            },
            {
                id: 'CERT-JH-RAN005',
                guideName: 'Vikash Kumar Singh',
                guideId: 'guide5',
                location: 'Ranchi',
                specialization: 'Adventure Sports',
                issueDate: new Date('2024-01-12').toISOString(),
                expiryDate: new Date('2025-01-12').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            },
            {
                id: 'CERT-JH-RAJ007',
                guideName: 'Arjun Munda Rajrappa',
                guideId: 'guide7',
                location: 'Rajrappa',
                specialization: 'Religious Tourism',
                issueDate: new Date('2024-03-01').toISOString(),
                expiryDate: new Date('2025-03-01').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            },
            {
                id: 'CERT-JH-LAT008',
                guideName: 'Deepika Latehar',
                guideId: 'guide10',
                location: 'Latehar',
                specialization: 'Tribal Culture',
                issueDate: new Date('2024-02-05').toISOString(),
                expiryDate: new Date('2025-02-05').toISOString(),
                issuedBy: 'Jharkhand Tourism Department'
            }
        ];
        
        this.saveCertificates(defaultCertificates);
        return defaultCertificates;
    }

    init() {
        this.setupEventListeners();
        this.setupOTPInputs();
        this.loadGuidesDisplay();
        this.updateStats();
        this.setupFilterButtons();
    }

    setupEventListeners() {
        const form = document.getElementById('guideRegistrationForm');
        if (form) {
            form.addEventListener('submit', (e) => this.handleRegistration(e));
        }

        // Phone validation
        const phoneInputs = document.querySelectorAll('#guidePhone, #guideAadharPhone');
        phoneInputs.forEach(input => {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').substring(0, 10);
            });
        });

        // Aadhar validation
        const aadharInput = document.getElementById('guideAadhar');
        if (aadharInput) {
            aadharInput.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').substring(0, 12);
            });
        }
    }

    setupOTPInputs() {
        const otpInputs = document.querySelectorAll('.otp-digit');
        otpInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                e.target.value = e.target.value.replace(/\D/g, '');
                if (e.target.value && index < otpInputs.length - 1) {
                    otpInputs[index + 1].focus();
                }
            });

            input.addEventListener('keydown', (e) => {
                if (e.key === 'Backspace' && !e.target.value && index > 0) {
                    otpInputs[index - 1].focus();
                }
            });
        });
    }

    setupFilterButtons() {
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.filterGuides(e.target.dataset.location);
            });
        });
    }

    generateId() {
        return 'JH' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 3).toUpperCase();
    }

    generateOTP() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    proceedToOTP() {
        const name = document.getElementById('guideName').value;
        const email = document.getElementById('guideEmail').value;
        const phone = document.getElementById('guidePhone').value;
        const location = document.getElementById('guideLocation').value;
        const aadhar = document.getElementById('guideAadhar').value;
        const aadharPhone = document.getElementById('guideAadharPhone').value;

        if (!name || !email || !phone || !location || !aadhar || !aadharPhone) {
            this.showNotification('Please fill all required fields', 'error');
            return;
        }

        if (aadhar.length !== 12) {
            this.showNotification('Aadhar number must be 12 digits', 'error');
            return;
        }

        if (aadharPhone.length !== 10) {
            this.showNotification('Phone number must be 10 digits', 'error');
            return;
        }

        // Check if Aadhar already exists
        const existingGuide = this.guides.find(g => g.aadharNumber === aadhar);
        if (existingGuide) {
            this.showNotification('This Aadhar number is already registered', 'error');
            return;
        }

        // Store registration data
        this.currentRegistration = {
            name, email, phone, location, aadhar, aadharPhone
        };

        // Generate and send OTP
        this.generatedOTP = this.generateOTP();
        console.log('Generated OTP:', this.generatedOTP); // For demo

        // Move to step 2
        document.getElementById('step1').classList.remove('active');
        document.getElementById('step2').classList.add('active');
        document.getElementById('otpPhoneDisplay').textContent = aadharPhone;

        // Start timer
        this.startOTPTimer();

        this.showNotification(`OTP sent to ${aadharPhone}. Demo OTP: ${this.generatedOTP}`, 'success');
    }

    startOTPTimer() {
        let timeLeft = 60;
        const timerElement = document.getElementById('resendTimer');
        const resendBtn = document.querySelector('.resend-btn');
        
        resendBtn.disabled = true;

        this.otpTimer = setInterval(() => {
            timeLeft--;
            timerElement.textContent = `Resend OTP (${timeLeft}s)`;

            if (timeLeft <= 0) {
                clearInterval(this.otpTimer);
                timerElement.textContent = 'Resend OTP';
                resendBtn.disabled = false;
            }
        }, 1000);
    }

    verifyOTP() {
        const otpInputs = document.querySelectorAll('.otp-digit');
        const enteredOTP = Array.from(otpInputs).map(input => input.value).join('');

        if (enteredOTP.length !== 6) {
            this.showNotification('Please enter complete 6-digit OTP', 'error');
            return;
        }

        if (enteredOTP !== this.generatedOTP) {
            this.showNotification('Invalid OTP. Please try again', 'error');
            otpInputs.forEach(input => input.value = '');
            otpInputs[0].focus();
            return;
        }

        // OTP verified
        clearInterval(this.otpTimer);
        this.currentRegistration.isAadharVerified = true;

        // Move to step 3
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step3').classList.add('active');

        this.showNotification('Aadhar verification successful!', 'success');
    }

    resendOTP() {
        this.generatedOTP = this.generateOTP();
        console.log('Resent OTP:', this.generatedOTP);
        
        const otpInputs = document.querySelectorAll('.otp-digit');
        otpInputs.forEach(input => input.value = '');
        otpInputs[0].focus();

        this.startOTPTimer();
        this.showNotification(`New OTP sent to ${this.currentRegistration.aadharPhone}. Demo OTP: ${this.generatedOTP}`, 'success');
    }

    handleRegistration(e) {
        e.preventDefault();
        
        const experience = document.getElementById('guideExperience').value;
        const specialization = document.getElementById('guideSpecialization').value;
        const languages = document.getElementById('guideLanguages').value;
        const description = document.getElementById('guideDescription').value;

        if (!experience || !specialization || !languages) {
            this.showNotification('Please fill all required professional fields', 'error');
            return;
        }

        // Create new guide
        const newGuide = {
            id: this.generateId(),
            ...this.currentRegistration,
            aadharNumber: this.currentRegistration.aadhar,
            aadharPhone: this.currentRegistration.aadharPhone,
            experience: parseInt(experience),
            specialization,
            languages,
            description,
            status: 'pending',
            registrationDate: new Date().toISOString(),
            certificateId: null
        };

        this.guides.push(newGuide);
        this.saveGuides();

        // Reset form
        this.resetForm();
        this.showNotification('Registration completed successfully! Your application is under review.', 'success');
    }

    resetForm() {
        document.getElementById('guideRegistrationForm').reset();
        document.getElementById('step2').classList.remove('active');
        document.getElementById('step3').classList.remove('active');
        document.getElementById('step1').classList.add('active');
        this.currentRegistration = {};
    }

    loadGuidesDisplay() {
        const container = document.getElementById('guidesList');
        if (!container) return;

        container.innerHTML = '';
        const verifiedGuides = this.guides.filter(guide => guide.status === 'verified');
        
        if (verifiedGuides.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: rgba(27, 67, 50, 0.8); font-size: 1.2rem; padding: 2rem;">No verified guides available at the moment.</p>';
            return;
        }

        verifiedGuides.forEach(guide => {
            const card = this.createGuideCard(guide);
            container.appendChild(card);
        });
    }

    createGuideCard(guide) {
        const card = document.createElement('div');
        card.className = 'guide-card';
        card.setAttribute('data-location', guide.location);
        
        const verificationBadge = guide.isAadharVerified ? 
            '<span style="color: #28a745; font-size: 0.9rem;">Aadhar Verified</span>' : '';
        
        card.innerHTML = `
            <div class="guide-status status-${guide.status}">${guide.status.toUpperCase()}</div>
            <h3 class="guide-name">${guide.name}</h3>
            ${verificationBadge}
            <div class="guide-info">
                <p><strong>Location:</strong> ${guide.location}</p>
                <p><strong>Specialization:</strong> ${guide.specialization}</p>
                <p><strong>Experience:</strong> ${guide.experience} years</p>
                <p><strong>Languages:</strong> ${guide.languages}</p>
                <p><strong>Phone:</strong> ${guide.phone}</p>
                <p><strong>Email:</strong> ${guide.email}</p>
                ${guide.description ? `<p><strong>Services:</strong> ${guide.description}</p>` : ''}
                ${guide.certificateId ? `<p><strong>Certificate:</strong> ${guide.certificateId}</p>` : ''}
            </div>
        `;
        
        return card;
    }

    getSpecializationEmoji(specialization) {
        // Emoji function removed - no longer needed
        return '';
    }

    filterGuides(location) {
        const cards = document.querySelectorAll('.guide-card');
        cards.forEach(card => {
            if (location === 'all' || card.getAttribute('data-location') === location) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    updateStats() {
        const totalGuides = document.getElementById('totalGuides');
        const totalLocations = document.getElementById('totalLocations');
        const totalCertificates = document.getElementById('totalCertificates');
        
        if (totalGuides) {
            totalGuides.textContent = this.guides.filter(g => g.status === 'verified').length;
        }
        
        if (totalLocations) {
            totalLocations.textContent = new Set(this.guides.map(g => g.location)).size;
        }
        
        if (totalCertificates) {
            totalCertificates.textContent = this.certificates.length;
        }
    }

    saveGuides(guides = this.guides) {
        localStorage.setItem('jharkhand_guides', JSON.stringify(guides));
    }

    saveCertificates(certificates = this.certificates) {
        localStorage.setItem('jharkhand_certificates', JSON.stringify(certificates));
    }

    showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }
}

// Global Functions
function proceedToOTP() {
    if (window.guideSystem) {
        window.guideSystem.proceedToOTP();
    }
}

function verifyOTP() {
    if (window.guideSystem) {
        window.guideSystem.verifyOTP();
    }
}

function resendOTP() {
    if (window.guideSystem) {
        window.guideSystem.resendOTP();
    }
}

function searchGuides() {
    const searchTerm = document.getElementById('searchGuides').value.toLowerCase();
    const cards = document.querySelectorAll('.guide-card');
    
    cards.forEach(card => {
        const text = card.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

function verifyCertificate() {
    const certificateId = document.getElementById('certificateId').value.trim();
    const resultDiv = document.getElementById('verificationResult');
    
    if (!certificateId) {
        resultDiv.innerHTML = '<p style="color: #dc3545; text-align: center; padding: 2rem;">Please enter a certificate ID</p>';
        return;
    }

    const certificates = JSON.parse(localStorage.getItem('jharkhand_certificates')) || [];
    const certificate = certificates.find(cert => cert.id.toUpperCase() === certificateId.toUpperCase());
    
    if (certificate) {
        const isValid = new Date(certificate.expiryDate) > new Date();
        resultDiv.innerHTML = `
            <div class="certificate-display">
                <div class="certificate-header">${isValid ? 'VERIFIED CERTIFICATE' : 'EXPIRED CERTIFICATE'}</div>
                <h3>${certificate.guideName}</h3>
                <p><strong>Certificate ID:</strong> ${certificate.id}</p>
                <p><strong>Location:</strong> ${certificate.location}</p>
                <p><strong>Specialization:</strong> ${certificate.specialization}</p>
                <p><strong>Aadhar Verified:</strong> Yes</p>
                <p><strong>Issue Date:</strong> ${new Date(certificate.issueDate).toLocaleDateString()}</p>
                <p><strong>Valid Until:</strong> ${new Date(certificate.expiryDate).toLocaleDateString()}</p>
                <p><strong>Issued By:</strong> ${certificate.issuedBy}</p>
                <p style="color: ${isValid ? '#28a745' : '#dc3545'}; margin-top: 2rem; font-weight: 600; font-size: 1.1rem;">
                    <strong>${isValid ? 'This certificate is valid and authentic.' : 'This certificate has expired.'}</strong>
                </p>
            </div>
        `;
    } else {
        resultDiv.innerHTML = `
            <div style="background: white; border: 2px solid #dc3545; border-radius: 15px; padding: 3rem; text-align: center; color: #dc3545; margin-top: 2rem;">
                <h3>Certificate Not Found</h3>
                <p>Invalid certificate ID. This certificate could not be verified.</p>
            </div>
        `;
    }
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({
        behavior: 'smooth'
    });
}

// Initialize system
document.addEventListener('DOMContentLoaded', function() {
    window.guideSystem = new GuideVerificationSystem();
});
