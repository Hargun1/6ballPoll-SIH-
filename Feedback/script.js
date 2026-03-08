class JharkhandFeedbackSystem {
    constructor() {
        this.currentRating = 0;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupFormValidation();
    }

    setupEventListeners() {
        // Star rating system - Enhanced for new theme
        const stars = document.querySelectorAll('.star');
        const starContainer = document.querySelector('.stars');
        
        stars.forEach((star, index) => {
            star.addEventListener('click', (e) => {
                e.preventDefault();
                this.currentRating = parseInt(e.target.dataset.value);
                this.updateStarDisplay();
                this.clearError('ratingError');
            });
            
            star.addEventListener('mouseover', (e) => {
                this.highlightStars(parseInt(e.target.dataset.value));
            });
        });

        if (starContainer) {
            starContainer.addEventListener('mouseleave', () => {
                this.updateStarDisplay();
            });
        }

        // Form submission
        const form = document.getElementById('feedbackForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                this.submitFeedback();
            });
        }

        // Character counter with theme colors
        const feedbackText = document.getElementById('feedbackText');
        const charCount = document.getElementById('charCount');
        
        if (feedbackText && charCount) {
            feedbackText.addEventListener('input', () => {
                const count = feedbackText.value.length;
                charCount.textContent = count;
                
                if (count > 500) {
                    charCount.style.color = '#D2001C';
                    feedbackText.style.borderColor = '#D2001C';
                } else if (count > 400) {
                    charCount.style.color = '#FF9800';
                    feedbackText.style.borderColor = '#FF9800';
                } else {
                    charCount.style.color = 'rgba(255, 214, 10, 0.7)';
                    feedbackText.style.borderColor = 'rgba(255, 214, 10, 0.2)';
                }
            });
        }

        this.setupRealTimeValidation();
    }

    setupRealTimeValidation() {
        const inputs = [
            { id: 'visitorName', errorId: 'nameError', validator: this.validateName },
            { id: 'emailAddress', errorId: 'emailError', validator: this.validateEmail },
            { id: 'visitedPlace', errorId: 'placeError', validator: this.validateRequired },
            { id: 'visitType', errorId: 'visitTypeError', validator: this.validateRequired },
            { id: 'feedbackText', errorId: 'feedbackError', validator: this.validateFeedback }
        ];

        inputs.forEach(({ id, errorId, validator }) => {
            const element = document.getElementById(id);
            if (!element) return;

            element.addEventListener('blur', () => {
                const error = validator.call(this, element.value.trim());
                this.showError(errorId, error);
            });
            
            element.addEventListener('input', () => {
                if (element.classList.contains('error')) {
                    const error = validator.call(this, element.value.trim());
                    if (!error) {
                        this.clearError(errorId);
                    }
                }
            });
        });
    }

    setupFormValidation() {
        // Additional validation setup if needed
    }

    highlightStars(rating) {
        const stars = document.querySelectorAll('.star');
        stars.forEach((star) => {
            const starValue = parseInt(star.dataset.value);
            if (starValue <= rating) {
                star.classList.add('active');
                star.style.color = 'var(--gold-color)';
                star.style.transform = 'scale(1.1)';
            } else {
                star.classList.remove('active');
                star.style.color = '#e9ecef';
                star.style.transform = 'scale(1)';
            }
        });
    }

    updateStarDisplay() {
        this.highlightStars(this.currentRating);
        
        const ratingText = document.getElementById('ratingText');
        if (ratingText) {
            const ratingTexts = {
                0: 'Please select a rating',
                1: 'Poor - Needs significant improvement',
                2: 'Fair - Below expectations',
                3: 'Good - Meets expectations',
                4: 'Very Good - Exceeds expectations',
                5: 'Excellent - Outstanding experience'
            };
            
            ratingText.textContent = ratingTexts[this.currentRating];
            if (this.currentRating > 0) {
                ratingText.style.color = 'var(--accent-color)';
            } else {
                ratingText.style.color = 'var(--text-dark)';
            }
        }
    }

    validateName(name) {
        if (!name) return 'Name is required';
        if (name.length < 2) return 'Name must be at least 2 characters';
        if (!/^[a-zA-Z\s]+$/.test(name)) return 'Name can only contain letters and spaces';
        return null;
    }

    validateEmail(email) {
        if (!email) return 'Email address is required';
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) return 'Please enter a valid email address';
        return null;
    }

    validateRequired(value) {
        if (!value) return 'This field is required';
        return null;
    }

    validateFeedback(feedback) {
        if (!feedback) return 'Feedback is required';
        if (feedback.length < 20) return 'Please provide at least 20 characters of feedback';
        if (feedback.length > 500) return 'Feedback cannot exceed 500 characters';
        return null;
    }

    validateRating() {
        if (this.currentRating === 0) return 'Please select a rating';
        return null;
    }

    showError(errorId, message) {
        const errorElement = document.getElementById(errorId);
        if (!errorElement) return;

        const inputElement = errorElement.previousElementSibling;
        
        if (message) {
            errorElement.textContent = message;
            if (inputElement) {
                inputElement.classList.add('error');
                inputElement.style.borderColor = '#D2001C';
            }
        } else {
            this.clearError(errorId);
        }
    }

    clearError(errorId) {
        const errorElement = document.getElementById(errorId);
        if (!errorElement) return;

        const inputElement = errorElement.previousElementSibling;
        
        errorElement.textContent = '';
        if (inputElement) {
            inputElement.classList.remove('error');
            inputElement.style.borderColor = 'rgba(255, 214, 10, 0.2)';
        }
    }

    async submitFeedback() {
        // Clear all previous errors
        const errorIds = ['nameError', 'emailError', 'placeError', 'visitTypeError', 'feedbackError', 'ratingError'];
        errorIds.forEach(id => this.clearError(id));

        // Get form data
        const formData = this.getFormData();
        
        // Validate all fields
        const errors = this.validateForm(formData);
        
        if (Object.keys(errors).length > 0) {
            Object.entries(errors).forEach(([field, message]) => {
                this.showError(`${field}Error`, message);
            });
            
            const firstErrorField = Object.keys(errors)[0];
            const fieldMap = {
                'name': 'visitorName',
                'email': 'emailAddress',
                'place': 'visitedPlace',
                'visitType': 'visitType',
                'feedback': 'feedbackText'
            };
            
            if (fieldMap[firstErrorField]) {
                const errorField = document.getElementById(fieldMap[firstErrorField]);
                if (errorField) errorField.focus();
            }
            
            this.showNotification('Please correct the errors before submitting.', 'error');
            return;
        }

        // Submit feedback
        const submitBtn = document.getElementById('submitFeedback');
        const originalText = submitBtn.innerHTML;
        
        submitBtn.innerHTML = '<span>Processing...</span>';
        submitBtn.disabled = true;

        try {
            // Simulate processing time
            await new Promise(resolve => setTimeout(resolve, 1500));
            
            const sentiment = await this.analyzeSentiment(formData.feedback);
            
            const feedback = {
                id: Date.now(),
                ...formData,
                sentiment,
                timestamp: new Date().toISOString(),
                date: new Date().toLocaleDateString('en-IN', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                }),
                time: new Date().toLocaleTimeString('en-IN', {
                    hour: '2-digit',
                    minute: '2-digit'
                })
            };

            this.saveFeedback(feedback);
            this.showSuccessMessage();
            
        } catch (error) {
            console.error('Error submitting feedback:', error);
            this.showNotification('An error occurred while submitting your feedback. Please try again.', 'error');
        } finally {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    }

    getFormData() {
        return {
            name: document.getElementById('visitorName')?.value.trim() || '',
            email: document.getElementById('emailAddress')?.value.trim() || '',
            place: document.getElementById('visitedPlace')?.value || '',
            visitType: document.getElementById('visitType')?.value || '',
            visitDuration: document.getElementById('visitDuration')?.value || '',
            feedback: document.getElementById('feedbackText')?.value.trim() || '',
            rating: this.currentRating,
            recommendToOthers: document.getElementById('recommendToOthers')?.checked || false
        };
    }

    validateForm(data) {
        const errors = {};
        
        const nameError = this.validateName(data.name);
        if (nameError) errors.name = nameError;
        
        const emailError = this.validateEmail(data.email);
        if (emailError) errors.email = emailError;
        
        const placeError = this.validateRequired(data.place);
        if (placeError) errors.place = 'Please select a destination';
        
        const visitTypeError = this.validateRequired(data.visitType);
        if (visitTypeError) errors.visitType = 'Please select the purpose of your visit';
        
        const feedbackError = this.validateFeedback(data.feedback);
        if (feedbackError) errors.feedback = feedbackError;
        
        const ratingError = this.validateRating();
        if (ratingError) errors.rating = ratingError;
        
        return errors;
    }

    async analyzeSentiment(text) {
        // Enhanced sentiment analysis for tourism feedback
        const positiveKeywords = [
            'amazing', 'beautiful', 'wonderful', 'excellent', 'fantastic', 'great', 'awesome',
            'spectacular', 'breathtaking', 'stunning', 'magnificent', 'peaceful', 'serene',
            'clean', 'friendly', 'helpful', 'professional', 'recommend', 'enjoyable',
            'memorable', 'perfect', 'incredible', 'outstanding', 'lovely', 'charming',
            'pleasant', 'comfortable', 'satisfying', 'impressive', 'delightful',
            'scenic', 'picturesque', 'cultural', 'heritage', 'spiritual', 'divine',
            'adventure', 'thrilling', 'authentic', 'traditional', 'hospitality',
            'welcoming', 'organized', 'accessible', 'affordable', 'value', 'worth'
        ];

        const negativeKeywords = [
            'terrible', 'awful', 'horrible', 'bad', 'worst', 'disappointing', 'poor',
            'dirty', 'crowded', 'expensive', 'rude', 'unprofessional', 'boring',
            'dangerous', 'unsafe', 'uncomfortable', 'unpleasant', 'waste', 'avoid',
            'overpriced', 'noisy', 'smelly', 'broken', 'damaged', 'outdated',
            'overrated', 'commercialized', 'rushed', 'congested', 'inaccessible',
            'unmaintained', 'polluted', 'littered', 'neglected', 'scam', 'fraud'
        ];

        const neutralKeywords = [
            'okay', 'average', 'normal', 'standard', 'typical', 'decent', 'fine',
            'regular', 'moderate', 'acceptable', 'reasonable', 'usual', 'common'
        ];

        // Tokenize and analyze
        const words = text.toLowerCase().split(/[\s.,!?;:"'()]+/);
        let positiveScore = 0;
        let negativeScore = 0;
        let neutralScore = 0;

        words.forEach(word => {
            const cleanWord = word.replace(/[^\w]/g, '');
            if (cleanWord.length < 2) return;

            if (positiveKeywords.some(keyword => 
                cleanWord.includes(keyword) || keyword.includes(cleanWord))) {
                positiveScore += 1;
            } else if (negativeKeywords.some(keyword => 
                cleanWord.includes(keyword) || keyword.includes(cleanWord))) {
                negativeScore += 1;
            } else if (neutralKeywords.some(keyword => 
                cleanWord.includes(keyword) || keyword.includes(cleanWord))) {
                neutralScore += 0.5;
            }
        });

        // Factor in rating
        if (this.currentRating >= 4) positiveScore += 2;
        else if (this.currentRating === 3) neutralScore += 1;
        else if (this.currentRating <= 2) negativeScore += 2;

        // Determine dominant sentiment
        let sentiment, confidence;
        
        if (positiveScore > negativeScore && positiveScore > neutralScore) {
            sentiment = 'positive';
            confidence = Math.min((positiveScore / Math.max(positiveScore + negativeScore + neutralScore, 1)) * 100, 95);
        } else if (negativeScore > positiveScore && negativeScore > neutralScore) {
            sentiment = 'negative';
            confidence = Math.min((negativeScore / Math.max(positiveScore + negativeScore + neutralScore, 1)) * 100, 95);
        } else {
            sentiment = 'neutral';
            confidence = 70;
        }

        // Ensure minimum confidence
        confidence = Math.max(confidence, 60);

        return {
            sentiment,
            confidence: Math.round(confidence),
            scores: {
                positive: positiveScore,
                negative: negativeScore,
                neutral: neutralScore
            }
        };
    }

    saveFeedback(feedback) {
        let existingFeedback = JSON.parse(localStorage.getItem('jharkhandFeedback')) || [];
        existingFeedback.unshift(feedback);
        
        // Keep only last 1000 feedback entries to prevent storage issues
        if (existingFeedback.length > 1000) {
            existingFeedback = existingFeedback.slice(0, 1000);
        }
        
        localStorage.setItem('jharkhandFeedback', JSON.stringify(existingFeedback));
    }

    showSuccessMessage() {
        // Hide form
        const feedbackSection = document.querySelector('.user-feedback-section');
        if (feedbackSection) {
            feedbackSection.style.display = 'none';
        }
        
        // Show success message
        const successMessage = document.getElementById('successMessage');
        if (successMessage) {
            successMessage.style.display = 'block';
            successMessage.scrollIntoView({ behavior: 'smooth' });
        }

        // Also show a notification
        this.showNotification('Thank you! Your feedback has been submitted successfully.', 'success');
    }

    showNotification(message, type = 'info') {
        let notification = document.getElementById('notification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'notification';
            notification.className = 'notification';
            document.body.appendChild(notification);
        }
        
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 5000);
    }
}

// Initialize the feedback system when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    new JharkhandFeedbackSystem();
});
