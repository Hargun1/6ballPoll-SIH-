// Complete Fixed Admin Panel for Guide Verification
class AdminPanel {
    constructor() {
        this.guides = [];
        this.certificates = [];
        this.isLoggedIn = localStorage.getItem('admin_logged_in') === 'true';
        this.init();
    }

    init() {
        this.loadData(); // Load data first
        this.checkAuthStatus();
        this.setupEventListeners();
        if (this.isLoggedIn) {
            this.loadAdminPanel();
        }
    }

    loadData() {
        // Load guides and certificates from localStorage
        this.guides = JSON.parse(localStorage.getItem('jharkhand_guides')) || [];
        this.certificates = JSON.parse(localStorage.getItem('jharkhand_certificates')) || [];
        
        console.log('Loaded guides:', this.guides); // Debug log
        console.log('Loaded certificates:', this.certificates); // Debug log
    }

    setupEventListeners() {
        const loginForm = document.getElementById('adminLoginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        }
    }

    checkAuthStatus() {
        const loginSection = document.getElementById('loginSection');
        const adminPanel = document.getElementById('adminPanel');
        
        if (this.isLoggedIn) {
            if (loginSection) loginSection.style.display = 'none';
            if (adminPanel) adminPanel.style.display = 'block';
        } else {
            if (loginSection) loginSection.style.display = 'block';
            if (adminPanel) adminPanel.style.display = 'none';
        }
    }

    handleLogin(e) {
        e.preventDefault();
        
        const username = document.getElementById('adminUsername').value.trim();
        const password = document.getElementById('adminPassword').value.trim();
        
        if (username === 'admin' && password === 'jharkhand2025') {
            this.isLoggedIn = true;
            localStorage.setItem('admin_logged_in', 'true');
            this.checkAuthStatus();
            this.loadAdminPanel();
            this.showNotification('Welcome to Jharkhand Tourism Admin Panel!', 'success');
        } else {
            this.showNotification('Invalid credentials! Use admin/jharkhand2025', 'error');
        }
    }

    loadAdminPanel() {
        this.loadData(); // Refresh data
        this.updateStats();
        this.loadPendingGuides();
        this.loadVerifiedGuides();
    }

    updateStats() {
        const pendingCount = this.guides.filter(g => g.status === 'pending').length;
        const verifiedCount = this.guides.filter(g => g.status === 'verified').length;
        const totalCount = this.guides.length;
        const certificateCount = this.certificates.length;

        console.log('Stats:', { pendingCount, verifiedCount, totalCount, certificateCount }); // Debug

        const pendingElement = document.getElementById('pendingCount');
        const verifiedElement = document.getElementById('verifiedCount');
        const totalElement = document.getElementById('totalCount');
        const certificateElement = document.getElementById('certificateCount');

        if (pendingElement) pendingElement.textContent = pendingCount;
        if (verifiedElement) verifiedElement.textContent = verifiedCount;
        if (totalElement) totalElement.textContent = totalCount;
        if (certificateElement) certificateElement.textContent = certificateCount;
    }

    loadPendingGuides() {
        const container = document.getElementById('pendingGuides');
        if (!container) {
            console.error('pendingGuides container not found');
            return;
        }

        const pendingGuides = this.guides.filter(guide => guide.status === 'pending');
        
        console.log('Pending guides found:', pendingGuides); // Debug log
        
        if (pendingGuides.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: rgba(255, 183, 64, 0.8);">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">📋</div>
                    <h3>No Pending Applications</h3>
                    <p>All applications have been processed or no new registrations yet.</p>
                    <button onclick="refreshData()" style="margin-top: 1rem; padding: 0.5rem 1rem; background: #ffb740; color: #080c14; border: none; border-radius: 5px; cursor: pointer;">🔄 Refresh Data</button>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        pendingGuides.forEach(guide => {
            const card = this.createPendingGuideCard(guide);
            container.appendChild(card);
        });
    }

    loadVerifiedGuides() {
        const container = document.getElementById('verifiedGuides');
        if (!container) return;

        const statusFilter = document.getElementById('statusFilter')?.value || 'verified';
        const locationFilter = document.getElementById('locationFilter')?.value || 'all';
        
        let filteredGuides = this.guides;
        
        if (statusFilter !== 'all') {
            filteredGuides = filteredGuides.filter(guide => guide.status === statusFilter);
        }
        
        if (locationFilter !== 'all') {
            filteredGuides = filteredGuides.filter(guide => guide.location === locationFilter);
        }
        
        if (filteredGuides.length === 0) {
            container.innerHTML = `
                <div style="text-align: center; padding: 3rem; color: rgba(255, 183, 64, 0.8);">
                    <div style="font-size: 4rem; margin-bottom: 1rem;">📭</div>
                    <h3>No Guides Found</h3>
                    <p>No guides match the selected filters.</p>
                </div>
            `;
            return;
        }

        container.innerHTML = '';
        filteredGuides.forEach(guide => {
            const card = this.createVerifiedGuideCard(guide);
            container.appendChild(card);
        });
    }

    createPendingGuideCard(guide) {
        const card = document.createElement('div');
        card.className = 'admin-guide-card';
        
        const aadharStatus = guide.isAadharVerified ? 
            '<span style="color: #28a745;">Aadhar Verified</span>' : 
            '<span style="color: #ffc107;">Aadhar Pending</span>';
        
        card.innerHTML = `
            <div class="guide-status status-pending" style="background: rgba(255, 193, 7, 0.2); color: #ffc107; padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem; font-weight: 600; margin-bottom: 1rem; display: inline-block;">PENDING REVIEW</div>
            <h3 style="color: #1B4332; margin-bottom: 1rem;">${guide.name}</h3>
            <p style="margin-bottom: 1rem;">${aadharStatus}</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1rem 0;">
                <div>
                    <p><strong>Email:</strong> ${guide.email}</p>
                    <p><strong>Phone:</strong> ${guide.phone}</p>
                    <p><strong>Location:</strong> ${guide.location}</p>
                    <p><strong>Specialization:</strong> ${guide.specialization}</p>
                    <p><strong>Aadhar:</strong> **** **** ${guide.aadharNumber ? guide.aadharNumber.slice(-4) : 'N/A'}</p>
                </div>
                <div>
                    <p><strong>Experience:</strong> ${guide.experience} years</p>
                    <p><strong>Languages:</strong> ${guide.languages}</p>
                    <p><strong>Aadhar Phone:</strong> ${guide.aadharPhone || 'N/A'}</p>
                    <p><strong>Applied:</strong> ${new Date(guide.registrationDate).toLocaleDateString()}</p>
                </div>
            </div>
            ${guide.description ? `<p style="margin-top: 1rem;"><strong>Description:</strong> ${guide.description}</p>` : ''}
            
            <div class="admin-actions" style="display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap;">
                <button class="verify-btn-admin" onclick="adminPanel.verifyGuide('${guide.id}')" style="background: linear-gradient(135deg, #28a745, #20b2aa); color: white; padding: 0.8rem 1.8rem; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;">
                    Verify & Issue Certificate
                </button>
                <button class="reject-btn" onclick="adminPanel.rejectGuide('${guide.id}')" style="background: linear-gradient(135deg, #dc3545, #ff6b6b); color: white; padding: 0.8rem 1.8rem; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;">
                    Reject Application
                </button>
            </div>
        `;
        
        return card;
    }

    createVerifiedGuideCard(guide) {
        const card = document.createElement('div');
        card.className = 'admin-guide-card';
        
        const aadharStatus = guide.isAadharVerified ? 
            '<span style="color: #28a745;">Aadhar Verified</span>' : 
            '<span style="color: #ffc107;">Aadhar Pending</span>';
        
        card.innerHTML = `
            <div class="guide-status status-${guide.status}" style="padding: 0.5rem 1rem; border-radius: 15px; font-size: 0.9rem; font-weight: 600; margin-bottom: 1rem; display: inline-block; ${this.getStatusStyles(guide.status)}">${this.getStatusDisplay(guide.status)}</div>
            <h3 style="color: #1B4332; margin-bottom: 1rem;">${guide.name}</h3>
            <p style="margin-bottom: 1rem;">${aadharStatus}</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin: 1rem 0;">
                <div>
                    <p><strong>Email:</strong> ${guide.email}</p>
                    <p><strong>Phone:</strong> ${guide.phone}</p>
                    <p><strong>Location:</strong> ${guide.location}</p>
                    <p><strong>Specialization:</strong> ${guide.specialization}</p>
                    <p><strong>Aadhar:</strong> **** **** ${guide.aadharNumber ? guide.aadharNumber.slice(-4) : 'N/A'}</p>
                </div>
                <div>
                    <p><strong>Experience:</strong> ${guide.experience} years</p>
                    <p><strong>Languages:</strong> ${guide.languages}</p>
                    <p><strong>Aadhar Phone:</strong> ${guide.aadharPhone || 'N/A'}</p>
                    <p><strong>Registered:</strong> ${new Date(guide.registrationDate).toLocaleDateString()}</p>
                    ${guide.certificateId ? `<p><strong>Certificate:</strong> ${guide.certificateId}</p>` : ''}
                </div>
            </div>
            ${guide.description ? `<p style="margin-top: 1rem;"><strong>Description:</strong> ${guide.description}</p>` : ''}
            
            <div class="admin-actions" style="display: flex; gap: 1rem; margin-top: 2rem; flex-wrap: wrap;">
                ${this.getActionButtons(guide)}
            </div>
        `;
        
        return card;
    }

    getStatusStyles(status) {
        switch(status) {
            case 'verified': return 'background: rgba(40, 167, 69, 0.2); color: #28a745;';
            case 'pending': return 'background: rgba(255, 193, 7, 0.2); color: #ffc107;';
            case 'rejected': return 'background: rgba(220, 53, 69, 0.2); color: #dc3545;';
            default: return 'background: rgba(255, 183, 64, 0.2); color: #ffb740;';
        }
    }

    getActionButtons(guide) {
        const buttonStyle = "padding: 0.8rem 1.8rem; border: none; border-radius: 25px; cursor: pointer; font-weight: 600; transition: all 0.3s ease;";
        
        switch (guide.status) {
            case 'verified':
                return `
                    <button onclick="adminPanel.unverifyGuide('${guide.id}')" style="${buttonStyle} background: linear-gradient(135deg, #ffc107, #ffa726); color: #1B4332;">
                        Unverify Guide
                    </button>
                    <button onclick="adminPanel.viewCertificate('${guide.certificateId}')" style="${buttonStyle} background: linear-gradient(135deg, #007bff, #42a5f5); color: white;">
                        View Certificate
                    </button>
                `;
            case 'rejected':
                return `
                    <button onclick="adminPanel.verifyGuide('${guide.id}')" style="${buttonStyle} background: linear-gradient(135deg, #28a745, #20b2aa); color: white;">
                        Verify & Issue Certificate
                    </button>
                `;
            case 'pending':
                return `
                    <button onclick="adminPanel.verifyGuide('${guide.id}')" style="${buttonStyle} background: linear-gradient(135deg, #28a745, #20b2aa); color: white;">
                        Verify & Issue Certificate
                    </button>
                    <button onclick="adminPanel.rejectGuide('${guide.id}')" style="${buttonStyle} background: linear-gradient(135deg, #dc3545, #ff6b6b); color: white;">
                        Reject Application
                    </button>
                `;
            default:
                return '';
        }
    }

    getStatusDisplay(status) {
        const statusMap = {
            'verified': 'VERIFIED',
            'pending': 'PENDING',
            'rejected': 'REJECTED'
        };
        return statusMap[status] || status.toUpperCase();
    }

    getSpecializationEmoji(specialization) {
        // Emoji function removed - no longer needed
        return '';
    }

    verifyGuide(guideId) {
        const guide = this.guides.find(g => g.id === guideId);
        if (!guide) return;

        if (!guide.isAadharVerified) {
            this.showNotification('Cannot verify guide without Aadhar verification', 'warning');
            return;
        }

        if (confirm(`Verify ${guide.name} as an official Jharkhand Tourism Guide?\n\nThis will:\n• Change status to VERIFIED\n• Generate a digital certificate\n• Make them visible to tourists`)) {
            // Generate certificate
            const certificate = this.generateCertificate(guide);
            this.certificates.push(certificate);
            
            // Update guide
            guide.status = 'verified';
            guide.certificateId = certificate.id;
            
            this.saveData();
            this.loadAdminPanel();
            
            this.showNotification(`${guide.name} has been verified! Certificate ${certificate.id} generated.`, 'success');
        }
    }

    rejectGuide(guideId) {
        const guide = this.guides.find(g => g.id === guideId);
        if (!guide) return;

        if (confirm(`Reject application from ${guide.name}?\n\nThis action can be reversed later if needed.`)) {
            guide.status = 'rejected';
            this.saveData();
            this.loadAdminPanel();
            this.showNotification(`${guide.name}'s application has been rejected.`, 'warning');
        }
    }

    unverifyGuide(guideId) {
        const guide = this.guides.find(g => g.id === guideId);
        if (!guide) return;

        if (confirm(`Unverify ${guide.name}?\n\nThis will:\n• Remove their verification status\n• Revoke their certificate\n• Hide them from public listings`)) {
            guide.status = 'pending';
            
            // Remove certificate
            if (guide.certificateId) {
                this.certificates = this.certificates.filter(cert => cert.id !== guide.certificateId);
                guide.certificateId = null;
            }
            
            this.saveData();
            this.loadAdminPanel();
            this.showNotification(`${guide.name} has been unverified and certificate revoked.`, 'warning');
        }
    }

    generateCertificate(guide) {
        const certificateId = `CERT-JH-${guide.location.substring(0,3).toUpperCase()}${Date.now().toString().slice(-3)}`;
        const issueDate = new Date();
        const expiryDate = new Date();
        expiryDate.setFullYear(expiryDate.getFullYear() + 1);

        return {
            id: certificateId,
            guideName: guide.name,
            guideId: guide.id,
            location: guide.location,
            specialization: guide.specialization,
            aadharNumber: guide.aadharNumber,
            issueDate: issueDate.toISOString(),
            expiryDate: expiryDate.toISOString(),
            issuedBy: 'Jharkhand Tourism Department'
        };
    }

    viewCertificate(certificateId) {
        const certificate = this.certificates.find(cert => cert.id === certificateId);
        if (!certificate) {
            this.showNotification('Certificate not found!', 'error');
            return;
        }

        // Open certificate in new window
        const certificateWindow = window.open('', '_blank', 'width=900,height=700');
        certificateWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>Digital Certificate - ${certificate.guideName}</title>
                <style>
                    body { 
                        font-family: 'Poppins', Arial, sans-serif; 
                        margin: 0; 
                        padding: 20px; 
                        background: linear-gradient(135deg, #080c14, #1a1f2e);
                        min-height: 100vh;
                        color: #ffb740;
                    }
                    .certificate {
                        max-width: 700px;
                        margin: 20px auto;
                        background: linear-gradient(135deg, #1a1f2e, #2d3748);
                        border: 4px solid #ffb740;
                        border-radius: 25px;
                        padding: 50px;
                        text-align: center;
                        box-shadow: 0 20px 60px rgba(0,0,0,0.5);
                    }
                    .header {
                        color: #ffb740;
                        font-size: 2.5rem;
                        margin-bottom: 10px;
                        font-weight: 700;
                    }
                    .guide-name {
                        font-size: 2.5rem;
                        color: #ffb740;
                        font-weight: 700;
                        margin: 30px 0;
                        text-decoration: underline;
                    }
                    .cert-id {
                        background: linear-gradient(135deg, #ffb740, #e6a336);
                        color: #080c14;
                        padding: 20px;
                        border-radius: 15px;
                        font-family: monospace;
                        font-size: 1.3rem;
                        margin: 30px 0;
                        letter-spacing: 2px;
                        font-weight: bold;
                    }
                    .print-btn {
                        background: linear-gradient(135deg, #ffb740, #e6a336);
                        color: #080c14;
                        padding: 15px 30px;
                        border: none;
                        border-radius: 25px;
                        cursor: pointer;
                        margin-top: 30px;
                        font-weight: 700;
                        font-size: 1.1rem;
                    }
                </style>
            </head>
            <body>
                <div class="certificate">
                    <div style="font-size: 4rem; margin-bottom: 20px;">🕉️</div>
                    <div class="header">झारखंड सरकार</div>
                    <div class="header">GOVERNMENT OF JHARKHAND</div>
                    <div style="color: #e6a336; font-size: 1.4rem; margin-bottom: 20px;">पर्यटन विभाग | TOURISM DEPARTMENT</div>
                    
                    <h2 style="color: #ffb740; margin: 30px 0; font-size: 2rem;">🏆 CERTIFICATE OF AUTHENTICITY</h2>
                    
                    <div>
                        <p style="font-size: 1.2rem;">This is to certify that</p>
                        <div class="guide-name">🎖️ ${certificate.guideName}</div>
                        <p style="font-size: 1.2rem;">is a <strong>VERIFIED & AUTHORIZED TOUR GUIDE</strong></p>
                        <p style="font-size: 1.1rem;">for tourism services in <strong>${certificate.location}, Jharkhand</strong></p>
                        <p style="font-size: 1rem;">Specialization: <strong>${certificate.specialization}</strong></p>
                        <p style="font-size: 0.95rem; color: #e6a336;">🛡️ Aadhar Verified Guide</p>
                    </div>
                    
                    <div class="cert-id">
                        <strong>Certificate ID:</strong> ${certificate.id}
                    </div>
                    
                    <p><strong>📅 Issue Date:</strong> ${new Date(certificate.issueDate).toLocaleDateString('en-IN')}</p>
                    <p><strong>📅 Valid Until:</strong> ${new Date(certificate.expiryDate).toLocaleDateString('en-IN')}</p>
                    <p><strong>🏛️ Issued By:</strong> ${certificate.issuedBy}</p>
                    
                    <p style="margin-top: 30px; font-style: italic;">
                        🔐 This is a digitally generated certificate with Aadhar verification.
                    </p>
                    
                    <button class="print-btn" onclick="window.print()">🖨️ Print Certificate</button>
                </div>
            </body>
            </html>
        `);
    }

    saveData() {
        localStorage.setItem('jharkhand_guides', JSON.stringify(this.guides));
        localStorage.setItem('jharkhand_certificates', JSON.stringify(this.certificates));
        console.log('Data saved to localStorage'); // Debug log
    }

    showNotification(message, type) {
        // Create notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            padding: 1rem 2rem;
            border-radius: 15px;
            color: white;
            font-weight: 600;
            z-index: 10001;
            max-width: 400px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            animation: slideIn 0.3s ease-out;
        `;
        
        // Set background based on type
        switch(type) {
            case 'success':
                notification.style.background = 'linear-gradient(135deg, #28a745, #20b2aa)';
                break;
            case 'error':
                notification.style.background = 'linear-gradient(135deg, #dc3545, #ff6b6b)';
                break;
            case 'warning':
                notification.style.background = 'linear-gradient(135deg, #ffc107, #ffa726)';
                notification.style.color = '#080c14';
                break;
            default:
                notification.style.background = 'linear-gradient(135deg, #007bff, #42a5f5)';
        }
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Remove after 5 seconds
        setTimeout(() => {
            notification.remove();
        }, 5000);
    }
}

// Global Functions
function filterGuides() {
    if (window.adminPanel) {
        window.adminPanel.loadVerifiedGuides();
    }
}

function refreshData() {
    if (window.adminPanel) {
        window.adminPanel.loadData();
        window.adminPanel.loadAdminPanel();
        window.adminPanel.showNotification('Data refreshed successfully!', 'success');
    }
}

function logout() {
    if (confirm('Are you sure you want to logout from admin panel?')) {
        localStorage.removeItem('admin_logged_in');
        location.reload();
    }
}

// Initialize admin panel when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing admin panel...'); // Debug log
    window.adminPanel = new AdminPanel();
});
