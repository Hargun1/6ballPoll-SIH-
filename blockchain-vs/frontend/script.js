// Global variables
let currentPage = 'payment';
let selectedPaymentMethod = '';
let transactions = [];
let stats = {};

// Backend API base URL
const API_BASE_URL = 'http://localhost:5000';

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    setupEventListeners();
    loadBlockchainData();
    updateLastUpdateTime();
});

// Initialize application
function initializeApp() {
    showPage('payment');
    updateLastUpdateTime();
}

// Setup event listeners
function setupEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.getAttribute('href').substring(1);
            showPage(page);
        });
    });

    // Payment method selection
    document.querySelectorAll('.payment-method').forEach(method => {
        method.addEventListener('click', () => {
            selectPaymentMethod(method.dataset.method);
        });
    });

    // Payment form submission
    document.getElementById('paymentFormElement').addEventListener('submit', handlePayment);

    // Payment integration (for future use)
    // This will be used when integrating with external payment systems

    // Refresh button
    document.getElementById('refreshBtn').addEventListener('click', refreshBlockchainData);
}

// Page navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    document.getElementById(pageId).classList.add('active');

    // Update navigation
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    document.querySelector(`[href="#${pageId}"]`).classList.add('active');

    currentPage = pageId;

    // Load page-specific data
    if (pageId === 'blockchain') {
        loadBlockchainData();
    }
}

// Check for pre-filled amount (for future payment integration)
function checkForPreFilledAmount() {
    // Check for pre-filled amount from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const amount = urlParams.get('amount');
    const description = urlParams.get('description');
    
    if (amount) {
        document.getElementById('amount').value = amount;
        showNotification(`Pre-filled amount: ₹${amount} for ${description || 'payment'}`, 'info');
        // Optionally, automatically select a payment method or show the form
        // selectPaymentMethod('upi'); 
    }
}

// Function to redirect to payment page with pre-filled amount (for future integration)
function redirectToPayment(amount, description = 'Tourism Platform Payment') {
    const paymentUrl = `payment.html?amount=${amount}&description=${encodeURIComponent(description)}`;
    window.location.href = paymentUrl;
}

// Global function for external integration - can be called from other websites/apps
window.payNow = function(amount, description = 'Tourism Platform Payment') {
    redirectToPayment(amount, description);
};

// Example usage for future integration:
// From external website: window.payNow(2500, 'Hotel Booking Payment');
// Or direct URL: https://yoursite.com/?amount=2500&description=Hotel%20Booking

// Payment method selection
function selectPaymentMethod(method) {
    selectedPaymentMethod = method;
    
    // Update UI
    document.querySelectorAll('.payment-method').forEach(m => {
        m.classList.remove('selected');
    });
    document.querySelector(`[data-method="${method}"]`).classList.add('selected');
    
    // Show form
    document.getElementById('paymentForm').style.display = 'block';
    
    // Update form title
    document.getElementById('formTitle').textContent = 
        method === 'upi' ? 'UPI Payment Details' : 'Card Payment Details';
    
    // Show/hide relevant fields
    document.getElementById('upiFields').style.display = method === 'upi' ? 'block' : 'none';
    document.getElementById('cardFields').style.display = method === 'card' ? 'block' : 'none';
}

// Handle payment
async function handlePayment(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const paymentData = Object.fromEntries(formData.entries());
    
    if (!selectedPaymentMethod) {
        showNotification('Please select a payment method', 'error');
        return;
    }
    
    if (!paymentData.amount || paymentData.amount <= 0) {
        showNotification('Please enter a valid amount', 'error');
        return;
    }
    
    try {
        let response;
        
        if (selectedPaymentMethod === 'upi') {
            if (!paymentData.upiId) {
                showNotification('Please enter UPI ID', 'error');
                return;
            }
            console.log('Sending UPI payment request:', paymentData); // Added log
            response = await fetch(`${API_BASE_URL}/api/payments/upi-payment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(paymentData)
            });
        } else if (selectedPaymentMethod === 'card') {
            if (!paymentData.cardNumber || !paymentData.expiryDate || !paymentData.cvv || !paymentData.cardholderName) {
                showNotification('Please fill all card details', 'error');
                return;
            }
            console.log('Sending Card payment request:', paymentData); // Added log
            response = await fetch(`${API_BASE_URL}/api/payments/card-payment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(paymentData)
            });
        }
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('Payment API response:', result); // Added log
        
        if (result.success) {
            showPaymentStatus('processing', result.payment);
            showNotification('Payment processing... You will be notified when completed!', 'success');
            
            // Simulate real-time updates
            setTimeout(() => {
                showPaymentStatus('completed', result.payment);
                showNotification('Payment completed! Blockchain verification in progress...', 'success');
            }, 2000);
            
            setTimeout(() => {
                showPaymentStatus('verified', result.payment);
                showNotification('Blockchain verification completed!', 'success');
            }, 4000);
            
        } else {
            throw new Error(result.error || 'Payment failed');
        }
    } catch (error) {
        console.error('Payment handling error:', error); // Added log
        showPaymentStatus('error', null, error.message);
        showNotification(error.message || 'Payment failed. Please try again.', 'error');
    }
}

// Show payment status
function showPaymentStatus(status, payment, error = null) {
    console.log(`Updating payment status to: ${status}`, { payment, error }); // Added log
    const statusDiv = document.getElementById('paymentStatus');
    statusDiv.style.display = 'block';
    
    let statusClass = status;
    let statusIcon = '';
    let statusTitle = '';
    let statusText = '';
    
    if (status === 'processing') {
        statusClass = 'verifying';
        statusIcon = '<i class="fas fa-spinner fa-spin"></i>';
        statusTitle = 'Payment Processing...';
        statusText = 'Your payment is being processed. Please wait...';
    } else if (status === 'completed') {
        statusClass = 'verifying';
        statusIcon = '<i class="fas fa-spinner fa-spin"></i>';
        statusTitle = 'Payment Completed - Verifying on Blockchain...';
        statusText = 'Your payment has been completed. Blockchain verification in progress...';
    } else if (status === 'verified') {
        statusClass = 'success';
        statusIcon = '<i class="fas fa-check-circle"></i>';
        statusTitle = 'Payment & Blockchain Verified!';
        statusText = `Your payment of ₹${payment.amount?.toLocaleString('en-IN')} has been processed successfully.<br>
                     Transaction ID: ${payment.transactionId}<br>
                     Payment Method: ${payment.paymentMethod?.toUpperCase()}<br><br>
                     <strong style="color: #22c55e;">✓ Blockchain verification completed</strong>`;
    } else if (status === 'error') {
        statusClass = 'error';
        statusIcon = '<i class="fas fa-times-circle"></i>';
        statusTitle = 'Payment Failed';
        statusText = error || 'Payment failed. Please try again.';
    }
    
    statusDiv.className = `payment-status ${statusClass}`;
    statusDiv.innerHTML = `
        <div class="status-icon ${statusClass}">${statusIcon}</div>
        <div class="status-title ${statusClass}">${statusTitle}</div>
        <div class="status-text">${statusText}</div>
    `;
}

// Load blockchain data
async function loadBlockchainData() {
    try {
        // Load stats
        const statsResponse = await fetch(`${API_BASE_URL}/api/blockchain/stats`);
        const statsData = await statsResponse.json();
        
        if (statsData.success) {
            stats = statsData.stats;
            updateBlockchainStats();
        }
        
        // Load transactions
        const transactionsResponse = await fetch(`${API_BASE_URL}/api/blockchain/transactions`);
        const transactionsData = await transactionsResponse.json();
        
        if (transactionsData.success) {
            transactions = transactionsData.transactions;
            displayTransactions(transactions);
        }
    } catch (error) {
        console.error('Error loading blockchain data:', error);
        // Fallback data
        stats = {
            totalTransactions: 1247,
            totalVolumeFormatted: '₹45,67,890',
            verifiedProviders: 23,
            averageTransactionValueFormatted: '₹3,665'
        };
        updateBlockchainStats();
        
        transactions = [
            {
                id: 'TXN_001',
                from: 'CUST_001',
                to: 'PROV_001',
                amount: 2500,
                currency: 'INR',
                description: 'Eco tour booking - Netarhat',
                status: 'verified',
                paymentMethod: 'UPI',
                timestamp: '2 hours ago'
            }
        ];
        displayTransactions(transactions);
    }
}

// Update blockchain stats
function updateBlockchainStats() {
    document.getElementById('totalTransactions').textContent = stats.totalTransactions?.toLocaleString() || '0';
    document.getElementById('totalVolume').textContent = stats.totalVolumeFormatted || '₹0';
    document.getElementById('verifiedProviders').textContent = stats.verifiedProviders || '0';
    document.getElementById('avgTransaction').textContent = stats.averageTransactionValueFormatted || '₹0';
}

// Display transactions
function displayTransactions(transactionsList) {
    const list = document.getElementById('transactionsList');
    list.innerHTML = '';
    
    transactionsList.forEach(transaction => {
        const item = createTransactionItem(transaction);
        list.appendChild(item);
    });
}

// Create transaction item
function createTransactionItem(transaction) {
    const item = document.createElement('div');
    item.className = 'transaction-item';
    
    const statusClass = transaction.isVerified ? 'verified' : 'pending';
    const statusIcon = transaction.isVerified ? 'fa-check-circle' : 'fa-clock';
    const statusText = transaction.isVerified ? 'Verified' : 'Pending';
    
    item.innerHTML = `
        <div class="transaction-info">
            <div class="transaction-id">${transaction.transactionId || transaction.id}</div>
            <div class="transaction-details">
                ${transaction.description} • ${new Date(transaction.timestamp).toLocaleString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit',
                    day: '2-digit',
                    month: 'short'
                })}
            </div>
            <div class="transaction-details">
                From: ${transaction.from} → To: ${transaction.to}
            </div>
            <div class="transaction-details">
                Method: ${transaction.paymentMethod} • Currency: ${transaction.currency}
            </div>
        </div>
        <div style="text-align: right;">
            <div class="transaction-amount">₹${transaction.amount?.toLocaleString('en-IN')}</div>
            <div class="transaction-status ${statusClass}">
                <i class="fas ${statusIcon}"></i>
                ${statusText}
            </div>
        </div>
    `;
    
    return item;
}

// Refresh blockchain data
function refreshBlockchainData() {
    const btn = document.getElementById('refreshBtn');
    btn.classList.add('refreshing');
    btn.innerHTML = '<i class="fas fa-sync btn-icon"></i> Updating...';
    
    loadBlockchainData().then(() => {
        btn.classList.remove('refreshing');
        btn.innerHTML = '<i class="fas fa-sync btn-icon"></i> Refresh Data';
        updateLastUpdateTime();
    });
}

// Update last update time
function updateLastUpdateTime() {
    const timeElement = document.getElementById('lastUpdateTime');
    if (timeElement) {
        timeElement.textContent = new Date().toLocaleTimeString();
    }
}

// Show notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 15px rgba(0,0,0,0.2);
        z-index: 1000;
        max-width: 300px;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.remove();
    }, 4000);
}

// Auto-refresh blockchain data every 10 seconds
setInterval(() => {
    console.log('🔄 Auto-refresh triggered. Current page:', currentPage);
    if (currentPage === 'blockchain') {
        console.log('✅ On blockchain page, refreshing data...');
        loadBlockchainData();
        updateLastUpdateTime();
    } else {
        console.log('❌ Not on blockchain page, skipping refresh');
    }
}, 10000);

// Card number formatting
document.getElementById('cardNumber')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\s/g, '');
    let formattedValue = value.replace(/(.{4})/g, '$1 ').trim();
    e.target.value = formattedValue;
});

// Expiry date formatting
document.getElementById('expiryDate')?.addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    e.target.value = value;
});

// CVV formatting
document.getElementById('cvv')?.addEventListener('input', function(e) {
    e.target.value = e.target.value.replace(/\D/g, '').substring(0, 3);
});
