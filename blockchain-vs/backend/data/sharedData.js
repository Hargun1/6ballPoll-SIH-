// Shared data store for blockchain transactions
const mockTransactions = new Map();
const mockServiceProviders = new Map();

// Initialize with some demo data
const initializeData = () => {
  // Mock service providers
  mockServiceProviders.set('PROV_001', {
    providerAddress: 'PROV_001',
    name: 'Jharkhand Eco Tours',
    category: 'Eco Tourism',
    isVerified: true,
    rating: 4.8,
    location: 'Netarhat, Jharkhand',
    bankAccount: '1234567890123456',
    ifscCode: 'SBIN0001234'
  });

  mockServiceProviders.set('PROV_002', {
    providerAddress: 'PROV_002',
    name: 'Tribal Heritage Guides',
    category: 'Cultural Tourism',
    isVerified: true,
    rating: 4.9,
    location: 'Deoghar, Jharkhand',
    bankAccount: '9876543210987654',
    ifscCode: 'HDFC0009876'
  });

  // Mock transactions in INR
  mockTransactions.set(1, {
    id: 1,
    from: 'CUST_001',
    to: 'PROV_001',
    amount: 2500, // ₹2500
    currency: 'INR',
    description: 'Eco tour booking for Netarhat',
    paymentType: 'TOUR_BOOKING',
    isVerified: true,
    timestamp: Date.now() - 86400000, // 1 day ago
    paymentMethod: 'UPI',
    transactionId: 'TXN_001',
    status: 'completed'
  });
};

// Initialize data
initializeData();

module.exports = {
  mockTransactions,
  mockServiceProviders
};
