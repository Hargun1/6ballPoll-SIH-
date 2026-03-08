const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { mockTransactions, mockServiceProviders } = require('./data/sharedData');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
  origin: '*',
  credentials: true
}));
app.use(bodyParser.json());

// In-memory storage for payments
const payments = new Map();
const transactions = new Map();

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    service: 'Tourism Blockchain Backend'
  });
});

// Blockchain stats
app.get('/api/blockchain/stats', (req, res) => {
  try {
    const allTransactions = Array.from(mockTransactions.values());
    const totalVolume = allTransactions.reduce((sum, tx) => sum + tx.amount, 0);
    
    const stats = {
      totalTransactions: mockTransactions.size,
      totalVolume: totalVolume,
      totalVolumeFormatted: `₹${totalVolume.toLocaleString('en-IN')}`,
      totalServiceProviders: mockServiceProviders.size,
      verifiedProviders: Array.from(mockServiceProviders.values())
        .filter(provider => provider.isVerified).length,
      averageTransactionValue: mockTransactions.size > 0 ? Math.round(totalVolume / mockTransactions.size) : 0,
      averageTransactionValueFormatted: `₹${Math.round(totalVolume / mockTransactions.size).toLocaleString('en-IN')}`,
      network: 'Jharkhand Tourism Blockchain',
      currency: 'INR'
    };

    res.json({
      success: true,
      stats: stats
    });
  } catch (error) {
    console.error('Blockchain stats error:', error);
    res.status(500).json({ error: 'Failed to get blockchain stats' });
  }
});

// Get all transactions
app.get('/api/blockchain/transactions', (req, res) => {
  try {
    const allTransactions = Array.from(mockTransactions.values())
      .sort((a, b) => b.timestamp - a.timestamp);
    
    res.json({
      success: true,
      transactions: allTransactions,
      count: allTransactions.length
    });
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Failed to get transactions' });
  }
});

// Create payment order
app.post('/api/payments/create-order', (req, res) => {
  try {
    const { amount, currency = 'INR', description, customerInfo } = req.body;
    
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const orderId = `ORDER_${Date.now()}`;
    const orderData = {
      id: orderId,
      amount: Math.round(amount * 100), // Convert to paise
      currency: currency,
      receipt: `tourism_${orderId}`,
      status: 'created',
      created_at: Date.now(),
      notes: {
        description: description || 'Tourism Platform Payment',
        customer: JSON.stringify(customerInfo || {}),
        platform: 'Jharkhand Tourism'
      }
    };

    payments.set(orderId, orderData);

    res.json({
      success: true,
      order: orderData,
      orderId: orderId
    });

  } catch (error) {
    console.error('Payment order creation error:', error);
    res.status(500).json({ error: 'Failed to create payment order' });
  }
});

// UPI Payment
app.post('/api/payments/upi-payment', (req, res) => {
  try {
    console.log('Backend: Received UPI payment request', req.body); // Added log
    const { amount, upiId, description, customerInfo } = req.body;

    if (!amount || !upiId) {
      console.log('Backend: UPI payment validation failed - missing amount or upiId'); // Added log
      return res.status(400).json({ error: 'Amount and UPI ID are required' });
    }

    const transactionId = `TXN_${Date.now()}`;
    const upiPayment = {
      transactionId: transactionId,
      amount: amount,
      upiId: upiId,
      description: description || 'Tourism Platform UPI Payment',
      customerInfo: customerInfo,
      status: 'processing',
      createdAt: new Date().toISOString(),
      paymentMethod: 'UPI',
      currency: 'INR',
      blockchainStatus: 'pending'
    };

    transactions.set(transactionId, upiPayment); // Set initial status
    console.log('Backend: UPI payment initiated', upiPayment); // Added log

    // Simulate UPI payment processing
    setTimeout(() => {
      upiPayment.status = 'completed';
      upiPayment.completedAt = new Date().toISOString();
      upiPayment.blockchainStatus = 'verifying';
      console.log('Backend: UPI payment simulated completion', upiPayment); // Added log
      
      // Create blockchain transaction
      const blockchainTransaction = {
        id: mockTransactions.size + 1,
        transactionId: transactionId,
        from: `CUST_${Date.now()}`,
        to: 'PROV_001',
        amount: parseFloat(amount),
        currency: 'INR',
        description: upiPayment.description,
        paymentType: 'TOUR_BOOKING',
        paymentMethod: 'UPI',
        isVerified: false,
        status: 'pending',
        timestamp: Date.now()
      };

      // Add to blockchain transactions
      mockTransactions.set(blockchainTransaction.id, blockchainTransaction);
      console.log(`🆕 New blockchain transaction created: ${transactionId} - ₹${amount}`);

      // Simulate blockchain verification after 2 more seconds
      setTimeout(() => {
        blockchainTransaction.isVerified = true;
        blockchainTransaction.status = 'completed';
        blockchainTransaction.verifiedAt = Date.now();
        upiPayment.blockchainStatus = 'verified';
        upiPayment.blockchainTransactionId = blockchainTransaction.transactionId;
        transactions.set(transactionId, upiPayment); // Update with final status
        
        // Update blockchain transaction
        mockTransactions.set(blockchainTransaction.id, blockchainTransaction);
        console.log(`✅ Blockchain transaction verified: ${transactionId} - ₹${amount}`);
      }, 2000);
      
    }, 2000);

    res.json({
      success: true,
      payment: upiPayment,
      message: 'UPI payment processing... You will be notified when completed.'
    });

  } catch (error) {
    console.error('UPI payment error:', error); // Added log
    res.status(500).json({ error: 'Failed to process UPI payment' });
  }
});

// Card Payment
app.post('/api/payments/card-payment', (req, res) => {
  try {
    console.log('Backend: Received Card payment request', req.body); // Added log
    const { amount, cardNumber, expiryDate, cvv, cardholderName, description, customerInfo } = req.body;

    if (!amount || !cardNumber || !expiryDate || !cvv || !cardholderName) {
      console.log('Backend: Card payment validation failed - missing details'); // Added log
      return res.status(400).json({ error: 'All card details are required' });
    }

    const transactionId = `TXN_${Date.now()}`;
    const cardPayment = {
      transactionId: transactionId,
      amount: amount,
      cardNumber: cardNumber.replace(/(.{4})/g, '$1 ').trim(),
      expiryDate: expiryDate,
      cardholderName: cardholderName,
      description: description || 'Tourism Platform Card Payment',
      customerInfo: customerInfo,
      status: 'processing',
      createdAt: new Date().toISOString(),
      paymentMethod: 'CARD',
      currency: 'INR',
      blockchainStatus: 'pending'
    };

    transactions.set(transactionId, cardPayment); // Set initial status
    console.log('Backend: Card payment initiated', cardPayment); // Added log

    // Simulate card payment processing
    setTimeout(() => {
      cardPayment.status = 'completed';
      cardPayment.completedAt = new Date().toISOString();
      cardPayment.blockchainStatus = 'verifying';
      console.log('Backend: Card payment simulated completion', cardPayment); // Added log
      
      // Create blockchain transaction
      const blockchainTransaction = {
        id: mockTransactions.size + 1,
        transactionId: transactionId,
        from: `CUST_${Date.now()}`,
        to: 'PROV_001',
        amount: parseFloat(amount),
        currency: 'INR',
        description: cardPayment.description,
        paymentType: 'TOUR_BOOKING',
        paymentMethod: 'CARD',
        isVerified: false,
        status: 'pending',
        timestamp: Date.now()
      };

      // Add to blockchain transactions
      mockTransactions.set(blockchainTransaction.id, blockchainTransaction);
      console.log(`🆕 New blockchain transaction created: ${transactionId} - ₹${amount}`);

      // Simulate blockchain verification after 2 more seconds
      setTimeout(() => {
        blockchainTransaction.isVerified = true;
        blockchainTransaction.status = 'completed';
        blockchainTransaction.verifiedAt = Date.now();
        cardPayment.blockchainStatus = 'verified';
        cardPayment.blockchainTransactionId = blockchainTransaction.transactionId;
        transactions.set(transactionId, cardPayment); // Update with final status
        
        // Update blockchain transaction
        mockTransactions.set(blockchainTransaction.id, blockchainTransaction);
        console.log(`✅ Blockchain transaction verified: ${transactionId} - ₹${amount}`);
      }, 2000);
      
    }, 3000);

    res.json({
      success: true,
      payment: cardPayment,
      message: 'Card payment processing... You will be notified when completed.'
    });

  } catch (error) {
    console.error('Card payment error:', error); // Added log
    res.status(500).json({ error: 'Failed to process card payment' });
  }
});

// Get payment status
app.get('/api/payments/status/:transactionId', (req, res) => {
  try {
    const { transactionId } = req.params;
    const payment = transactions.get(transactionId);

    if (!payment) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json({
      success: true,
      payment: payment
    });

  } catch (error) {
    console.error('Payment status error:', error);
    res.status(500).json({ error: 'Failed to get payment status' });
  }
});

// Tourism destinations
app.get('/api/tourism/destinations', (req, res) => {
  try {
    const destinations = [
      {
        id: 1,
        name: 'Netarhat',
        type: 'Eco Tourism',
        description: 'Known as the "Queen of Chotanagpur", Netarhat offers breathtaking views and cool climate.',
        location: 'Latehar District, Jharkhand',
        price: '₹2000 - ₹5000',
        rating: 4.8,
        activities: ['Nature Walks', 'Photography', 'Bird Watching'],
        bestTime: 'October to March',
        isBlockchainVerified: true
      },
      {
        id: 2,
        name: 'Betla National Park',
        type: 'Wildlife Tourism',
        description: 'Home to diverse wildlife including tigers, elephants, and various bird species.',
        location: 'Palamu District, Jharkhand',
        price: '₹1500 - ₹4000',
        rating: 4.6,
        activities: ['Safari', 'Wildlife Photography', 'Nature Trails'],
        bestTime: 'November to April',
        isBlockchainVerified: true
      },
      {
        id: 3,
        name: 'Deoghar',
        type: 'Religious Tourism',
        description: 'Famous for the Baidyanath Temple, one of the 12 Jyotirlingas in India.',
        location: 'Deoghar District, Jharkhand',
        price: '₹1000 - ₹3000',
        rating: 4.7,
        activities: ['Temple Visit', 'Pilgrimage', 'Cultural Experience'],
        bestTime: 'October to March',
        isBlockchainVerified: true
      }
    ];

    res.json({
      success: true,
      destinations: destinations,
      count: destinations.length
    });
  } catch (error) {
    console.error('Get destinations error:', error);
    res.status(500).json({ error: 'Failed to get destinations' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Tourism Blockchain Backend running on port ${PORT}`);
  console.log(`🌐 Health check: http://localhost:${PORT}/api/health`);
});
