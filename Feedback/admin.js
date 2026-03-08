class TourismAdminDashboard {
    constructor() {
        this.feedbackData = [];
        this.filteredData = [];
        this.currentSection = 'overview';
        this.charts = {};
        this.currentPage = 1;
        this.itemsPerPage = 10;
        
        // Check login status before initializing
        this.checkLoginStatus();
        this.init();
    }

    checkLoginStatus() {
        const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
        const loginTime = sessionStorage.getItem('loginTime');
        
        if (!isLoggedIn || !loginTime) {
            window.location.href = 'admin-login.html';
            return;
        }
        
        // Check if session expired (24 hours)
        const loginDate = new Date(loginTime);
        const currentDate = new Date();
        const hoursDiff = (currentDate - loginDate) / (1000 * 60 * 60);
        
        if (hoursDiff > 24) {
            sessionStorage.removeItem('adminLoggedIn');
            sessionStorage.removeItem('loginTime');
            window.location.href = 'admin-login.html';
            return;
        }
    }

    init() {
        this.loadFeedbackData();
        this.setupEventListeners();
        this.setupNavigation();
        this.initializeDashboard();
        this.startAutoRefresh();
    }

    loadFeedbackData() {
        this.feedbackData = JSON.parse(localStorage.getItem('jharkhandFeedback')) || [];
        this.filteredData = [...this.feedbackData];
        this.updateLastUpdated();
    }

    setupEventListeners() {
        // Logout button
        document.getElementById('logoutBtn')?.addEventListener('click', () => {
            this.logout();
        });

        // Navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });

        // Header actions
        document.getElementById('refreshData')?.addEventListener('click', () => {
            this.refreshData();
        });

        document.getElementById('exportReport')?.addEventListener('click', () => {
            this.exportReport();
        });

        // Destination filters
        document.getElementById('destinationFilter')?.addEventListener('change', () => {
            this.applyDestinationFilters();
        });

        document.getElementById('timeRangeFilter')?.addEventListener('change', () => {
            this.applyDestinationFilters();
        });

        // Feedback list filters
        document.getElementById('searchFeedback')?.addEventListener('input', () => {
            this.applyFeedbackFilters();
        });

        document.getElementById('sentimentFilterList')?.addEventListener('change', () => {
            this.applyFeedbackFilters();
        });

        document.getElementById('ratingFilterList')?.addEventListener('change', () => {
            this.applyFeedbackFilters();
        });

        // Report generation
        document.getElementById('generateReport')?.addEventListener('click', () => {
            this.generateCustomReport();
        });

        // Data management
        document.getElementById('backupData')?.addEventListener('click', () => {
            this.backupData();
        });

        document.getElementById('clearOldData')?.addEventListener('click', () => {
            this.clearOldData();
        });

        document.getElementById('resetAnalytics')?.addEventListener('click', () => {
            this.resetAnalytics();
        });
    }

    logout() {
        sessionStorage.removeItem('adminLoggedIn');
        sessionStorage.removeItem('loginTime');
        this.showNotification('Logged out successfully', 'info');
        setTimeout(() => {
            window.location.href = 'admin-login.html';
        }, 1000);
    }

    setupNavigation() {
        const navBtns = document.querySelectorAll('.nav-btn');
        const sections = document.querySelectorAll('.dashboard-section');

        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active nav button
                navBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Show corresponding section
                const sectionId = btn.dataset.section;
                sections.forEach(section => {
                    section.classList.remove('active');
                });
                document.getElementById(sectionId)?.classList.add('active');

                this.currentSection = sectionId;
                this.loadSectionData(sectionId);
            });
        });
    }

    switchSection(sectionId) {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.section === sectionId);
        });

        document.querySelectorAll('.dashboard-section').forEach(section => {
            section.classList.toggle('active', section.id === sectionId);
        });

        this.currentSection = sectionId;
        this.loadSectionData(sectionId);
    }

    loadSectionData(sectionId) {
        switch (sectionId) {
            case 'overview':
                this.loadOverview();
                break;
            case 'sentiment':
                this.loadSentimentAnalysis();
                break;
            case 'destinations':
                this.loadDestinationAnalysis();
                break;
            case 'feedback-list':
                this.loadFeedbackList();
                break;
            case 'reports':
                this.loadReportsSection();
                break;
        }
    }

    initializeDashboard() {
        this.loadOverview();
        this.populateDestinationFilter();
    }

    loadOverview() {
        const stats = this.calculateOverviewStats();
        
        // Update stat cards
        document.getElementById('totalFeedback').textContent = stats.totalFeedback;
        document.getElementById('averageRating').textContent = stats.averageRating;
        document.getElementById('positiveSentiment').textContent = `${stats.positiveSentiment}%`;
        document.getElementById('responseRate').textContent = `${stats.responseRate}%`;

        // Update trends
        document.getElementById('feedbackTrend').textContent = stats.feedbackTrend;
        document.getElementById('ratingTrend').textContent = stats.ratingTrend;
        document.getElementById('sentimentTrend').textContent = stats.sentimentTrend;

        // Load charts
        this.loadTimelineChart();
        this.loadRatingChart();
        this.loadRecentActivity();
    }

    calculateOverviewStats() {
        const total = this.feedbackData.length;
        
        if (total === 0) {
            return {
                totalFeedback: 0,
                averageRating: '0.0',
                positiveSentiment: 0,
                responseRate: 0,
                feedbackTrend: 'No data available',
                ratingTrend: 'No data available',
                sentimentTrend: 'No data available'
            };
        }

        const avgRating = (this.feedbackData.reduce((sum, f) => sum + f.rating, 0) / total).toFixed(1);
        
        const sentimentCounts = this.feedbackData.reduce((acc, f) => {
            acc[f.sentiment.sentiment] = (acc[f.sentiment.sentiment] || 0) + 1;
            return acc;
        }, {});

        const positiveSentiment = Math.round(((sentimentCounts.positive || 0) / total) * 100);
        const responseRate = Math.min(Math.round((total / Math.max(total * 1.2, 100)) * 100), 100);

        // Calculate trends (comparing last 7 days vs previous 7 days)
        const now = new Date();
        const last7Days = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        const last14Days = new Date(now.getTime() - 14 * 24 * 60 * 60 * 1000);

        const recent = this.feedbackData.filter(f => new Date(f.timestamp) >= last7Days);
        const previous = this.feedbackData.filter(f => 
            new Date(f.timestamp) >= last14Days && new Date(f.timestamp) < last7Days
        );

        const feedbackTrend = this.calculateTrend(recent.length, previous.length);
        const ratingTrend = this.calculateRatingTrend(recent, previous);
        const sentimentTrend = this.calculateSentimentTrend(recent, previous);

        return {
            totalFeedback: total,
            averageRating: avgRating,
            positiveSentiment,
            responseRate,
            feedbackTrend,
            ratingTrend,
            sentimentTrend
        };
    }

    calculateTrend(current, previous) {
        if (previous === 0) return current > 0 ? `↑ ${current} new` : 'No change';
        
        const change = ((current - previous) / previous * 100);
        const arrow = change > 0 ? '↑' : change < 0 ? '↓' : '→';
        const changeText = Math.abs(change).toFixed(1);
        
        if (change > 0) return `${arrow} +${changeText}% vs last week`;
        if (change < 0) return `${arrow} ${changeText}% vs last week`;
        return '→ No change';
    }

    calculateRatingTrend(recent, previous) {
        if (recent.length === 0 && previous.length === 0) return 'No data';
        if (previous.length === 0) return recent.length > 0 ? 'New ratings available' : 'No data';
        if (recent.length === 0) return 'No recent ratings';

        const recentAvg = recent.reduce((sum, f) => sum + f.rating, 0) / recent.length;
        const previousAvg = previous.reduce((sum, f) => sum + f.rating, 0) / previous.length;
        
        const diff = recentAvg - previousAvg;
        const arrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '→';
        
        if (Math.abs(diff) < 0.1) return '→ Stable rating';
        return `${arrow} ${diff > 0 ? '+' : ''}${diff.toFixed(2)} from last week`;
    }

    calculateSentimentTrend(recent, previous) {
        if (recent.length === 0 && previous.length === 0) return 'No data';
        if (previous.length === 0) return 'New sentiment data available';
        if (recent.length === 0) return 'No recent sentiment data';

        const recentPositive = recent.filter(f => f.sentiment.sentiment === 'positive').length / recent.length * 100;
        const previousPositive = previous.filter(f => f.sentiment.sentiment === 'positive').length / previous.length * 100;
        
        const diff = recentPositive - previousPositive;
        const arrow = diff > 0 ? '↑' : diff < 0 ? '↓' : '→';
        
        if (Math.abs(diff) < 1) return '→ Stable sentiment';
        return `${arrow} ${diff > 0 ? '+' : ''}${diff.toFixed(1)}% positive sentiment`;
    }

    loadTimelineChart() {
        const ctx = document.getElementById('timelineChart')?.getContext('2d');
        if (!ctx) return;

        // Destroy existing chart
        if (this.charts.timeline) {
            this.charts.timeline.destroy();
        }

        // Group feedback by date
        const dateGroups = {};
        const last30Days = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        
        // Initialize all dates with 0
        for (let i = 29; i >= 0; i--) {
            const date = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
            const dateKey = date.toISOString().split('T')[0];
            dateGroups[dateKey] = 0;
        }

        // Count feedback per date
        this.feedbackData.forEach(feedback => {
            const date = new Date(feedback.timestamp);
            if (date >= last30Days) {
                const dateKey = date.toISOString().split('T')[0];
                dateGroups[dateKey] = (dateGroups[dateKey] || 0) + 1;
            }
        });

        const labels = Object.keys(dateGroups).map(date => {
            return new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
        });
        const data = Object.values(dateGroups);

        this.charts.timeline = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Feedback Count',
                    data: data,
                    borderColor: '#ffb740',
                    backgroundColor: 'rgba(255, 183, 64, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#ffb740',
                    pointBorderColor: '#ffb740',
                    pointHoverBackgroundColor: '#ffa000',
                    pointHoverBorderColor: '#ffa000'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 3,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: 'rgba(255, 183, 64, 0.7)',
                            maxTicksLimit: 8
                        },
                        grid: {
                            color: 'rgba(255, 183, 64, 0.1)'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: 'rgba(255, 183, 64, 0.7)',
                            stepSize: 1
                        },
                        grid: {
                            color: 'rgba(255, 183, 64, 0.1)'
                        }
                    }
                }
            }
        });
    }

    loadRatingChart() {
        const ctx = document.getElementById('ratingChart')?.getContext('2d');
        if (!ctx) return;

        if (this.charts.rating) {
            this.charts.rating.destroy();
        }

        const ratingCounts = [1, 2, 3, 4, 5].map(rating => 
            this.feedbackData.filter(f => f.rating === rating).length
        );

        this.charts.rating = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['1★', '2★', '3★', '4★', '5★'],
                datasets: [{
                    label: 'Feedback Count',
                    data: ratingCounts,
                    backgroundColor: [
                        'rgba(244, 67, 54, 0.8)',
                        'rgba(255, 152, 0, 0.8)',
                        'rgba(255, 193, 7, 0.8)',
                        'rgba(139, 195, 74, 0.8)',
                        'rgba(76, 175, 80, 0.8)'
                    ],
                    borderColor: [
                        '#f44336',
                        '#FF9800',
                        '#FFC107',
                        '#8BC34A',
                        '#4CAF50'
                    ],
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 2.5,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        ticks: {
                            color: 'rgba(255, 183, 64, 0.7)',
                            font: {
                                size: 12
                            }
                        },
                        grid: {
                            color: 'rgba(255, 183, 64, 0.1)'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        ticks: {
                            color: 'rgba(255, 183, 64, 0.7)',
                            stepSize: 1
                        },
                        grid: {
                            color: 'rgba(255, 183, 64, 0.1)'
                        }
                    }
                }
            }
        });
    }

    loadRecentActivity() {
        const activityContainer = document.getElementById('recentActivity');
        if (!activityContainer) return;

        const recentFeedback = this.feedbackData.slice(0, 5);

        if (recentFeedback.length === 0) {
            activityContainer.innerHTML = '<p style="text-align: center; color: rgba(255, 183, 64, 0.6);">No recent activity</p>';
            return;
        }

        const activityHTML = recentFeedback.map(feedback => {
            const timeAgo = this.getTimeAgo(new Date(feedback.timestamp));
            return `
                <div class="activity-item">
                    <div>
                        <strong>${feedback.name}</strong> rated ${this.getPlaceName(feedback.place)} 
                        <span class="sentiment-badge sentiment-${feedback.sentiment.sentiment}">
                            ${feedback.sentiment.sentiment}
                        </span>
                    </div>
                    <div style="color: rgba(255, 183, 64, 0.7); font-size: 0.9em;">
                        ${timeAgo}
                    </div>
                </div>
            `;
        }).join('');

        activityContainer.innerHTML = activityHTML;
    }

    loadSentimentAnalysis() {
        const sentimentStats = this.calculateSentimentStats();
        
        // Update sentiment cards
        document.getElementById('positiveCount').textContent = sentimentStats.positive.count;
        document.getElementById('positivePercent').textContent = `${sentimentStats.positive.percent}%`;
        document.getElementById('neutralCount').textContent = sentimentStats.neutral.count;
        document.getElementById('neutralPercent').textContent = `${sentimentStats.neutral.percent}%`;
        document.getElementById('negativeCount').textContent = sentimentStats.negative.count;
        document.getElementById('negativePercent').textContent = `${sentimentStats.negative.percent}%`;

        // Load sentiment chart
        this.loadSentimentChart();
        
        // Generate AI insights
        this.loadSentimentInsights();
        
        // Load keyword analysis
        this.loadKeywordAnalysis();
    }

    calculateSentimentStats() {
        const total = this.feedbackData.length;
        
        if (total === 0) {
            return {
                positive: { count: 0, percent: 0 },
                neutral: { count: 0, percent: 0 },
                negative: { count: 0, percent: 0 }
            };
        }

        const counts = this.feedbackData.reduce((acc, f) => {
            acc[f.sentiment.sentiment] = (acc[f.sentiment.sentiment] || 0) + 1;
            return acc;
        }, {});

        return {
            positive: { 
                count: counts.positive || 0, 
                percent: Math.round(((counts.positive || 0) / total) * 100) 
            },
            neutral: { 
                count: counts.neutral || 0, 
                percent: Math.round(((counts.neutral || 0) / total) * 100) 
            },
            negative: { 
                count: counts.negative || 0, 
                percent: Math.round(((counts.negative || 0) / total) * 100) 
            }
        };
    }

    loadSentimentChart() {
        const ctx = document.getElementById('sentimentChart')?.getContext('2d');
        if (!ctx) return;

        if (this.charts.sentiment) {
            this.charts.sentiment.destroy();
        }

        const stats = this.calculateSentimentStats();

        this.charts.sentiment = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Positive', 'Neutral', 'Negative'],
                datasets: [{
                    data: [stats.positive.percent, stats.neutral.percent, stats.negative.percent],
                    backgroundColor: [
                        'rgba(76, 175, 80, 0.8)',
                        'rgba(255, 183, 64, 0.8)',
                        'rgba(244, 67, 54, 0.8)'
                    ],
                    borderColor: [
                        '#4CAF50',
                        '#ffb740',
                        '#f44336'
                    ],
                    borderWidth: 2,
                    hoverOffset: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                aspectRatio: 1.2,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: '#ffb740',
                            padding: 15,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return context.label + ': ' + context.parsed + '%';
                            }
                        }
                    }
                }
            }
        });
    }

    loadSentimentInsights() {
        const insightsContainer = document.getElementById('sentimentInsights');
        if (!insightsContainer) return;

        const insights = this.generateSentimentInsights();
        
        const insightsHTML = insights.map(insight => `
            <div class="insight-card">
                <h4>${insight.title}</h4>
                <p>${insight.description}</p>
                <div style="margin-top: 10px; font-size: 0.9em; color: rgba(255, 183, 64, 0.7);">
                    Confidence: ${insight.confidence}%
                </div>
            </div>
        `).join('');

        insightsContainer.innerHTML = insightsHTML;
    }

    generateSentimentInsights() {
        const insights = [];
        const stats = this.calculateSentimentStats();
        const total = this.feedbackData.length;

        if (total === 0) {
            return [{
                title: 'Insufficient Data',
                description: 'Not enough feedback data available to generate meaningful insights.',
                confidence: 0
            }];
        }

        // Overall sentiment insight
        if (stats.positive.percent >= 70) {
            insights.push({
                title: 'Excellent Visitor Satisfaction',
                description: `${stats.positive.percent}% of visitors have positive experiences. This indicates strong tourism performance and visitor satisfaction.`,
                confidence: 90
            });
        } else if (stats.positive.percent >= 50) {
            insights.push({
                title: 'Good Overall Performance',
                description: `${stats.positive.percent}% positive sentiment shows satisfactory tourism services with room for improvement.`,
                confidence: 80
            });
        } else if (stats.negative.percent >= 40) {
            insights.push({
                title: 'Attention Required',
                description: `High negative sentiment (${stats.negative.percent}%) indicates significant issues that need immediate addressing.`,
                confidence: 95
            });
        }

        // Trending insights
        const recentFeedback = this.feedbackData.slice(0, Math.min(10, this.feedbackData.length));
        if (recentFeedback.length > 0) {
            const recentPositive = recentFeedback.filter(f => f.sentiment.sentiment === 'positive').length;
            const recentPositivePercent = Math.round((recentPositive / recentFeedback.length) * 100);

            if (recentPositivePercent > stats.positive.percent + 10) {
                insights.push({
                    title: 'Improving Trend',
                    description: `Recent feedback shows ${recentPositivePercent}% positive sentiment, indicating improving visitor experiences.`,
                    confidence: 75
                });
            } else if (recentPositivePercent < stats.positive.percent - 10) {
                insights.push({
                    title: 'Declining Trend',
                    description: `Recent feedback shows declining satisfaction. Immediate intervention recommended.`,
                    confidence: 85
                });
            }
        }

        // Rating-sentiment correlation
        const avgRating = this.feedbackData.reduce((sum, f) => sum + f.rating, 0) / total;
        if (avgRating >= 4 && stats.positive.percent < 60) {
            insights.push({
                title: 'Rating-Sentiment Mismatch',
                description: 'High ratings but lower positive sentiment suggests visitors may be polite in ratings but honest in comments.',
                confidence: 70
            });
        }

        return insights.length > 0 ? insights : [{
            title: 'Standard Performance',
            description: 'Tourism performance is within normal ranges. Continue monitoring for trends.',
            confidence: 60
        }];
    }

    loadKeywordAnalysis() {
        const positiveContainer = document.getElementById('positiveKeywords');
        const negativeContainer = document.getElementById('negativeKeywords');
        
        if (!positiveContainer || !negativeContainer) return;

        const keywords = this.extractKeywords();
        
        // Positive keywords
        const positiveHTML = keywords.positive.slice(0, 10).map(keyword => `
            <span class="keyword-tag" style="font-size: ${Math.min(1 + keyword.count * 0.1, 1.5)}em;">
                ${keyword.word} (${keyword.count})
            </span>
        `).join('');
        
        // Negative keywords
        const negativeHTML = keywords.negative.slice(0, 10).map(keyword => `
            <span class="keyword-tag" style="font-size: ${Math.min(1 + keyword.count * 0.1, 1.5)}em; border-color: rgba(244, 67, 54, 0.3); color: rgba(244, 67, 54, 0.8);">
                ${keyword.word} (${keyword.count})
            </span>
        `).join('');

        positiveContainer.innerHTML = positiveHTML || '<p style="color: rgba(255, 183, 64, 0.6);">No positive keywords found</p>';
        negativeContainer.innerHTML = negativeHTML || '<p style="color: rgba(255, 183, 64, 0.6);">No negative keywords found</p>';
    }

    extractKeywords() {
        const positiveWords = {};
        const negativeWords = {};

        const commonWords = new Set(['the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'is', 'was', 'are', 'were', 'been', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'can', 'cannot', 'very', 'really', 'quite', 'just', 'only', 'also', 'even', 'still', 'much', 'many', 'more', 'most', 'some', 'any', 'all', 'each', 'every', 'both', 'either', 'neither', 'other', 'another', 'such', 'what', 'which', 'who', 'when', 'where', 'why', 'how', 'that', 'this', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'me', 'him', 'her', 'us', 'them', 'my', 'your', 'his', 'our', 'their']);

        this.feedbackData.forEach(feedback => {
            const words = feedback.feedback.toLowerCase()
                .replace(/[^\w\s]/g, ' ')
                .split(/\s+/)
                .filter(word => word.length > 3 && !commonWords.has(word));

            words.forEach(word => {
                if (feedback.sentiment.sentiment === 'positive') {
                    positiveWords[word] = (positiveWords[word] || 0) + 1;
                } else if (feedback.sentiment.sentiment === 'negative') {
                    negativeWords[word] = (negativeWords[word] || 0) + 1;
                }
            });
        });

        return {
            positive: Object.entries(positiveWords)
                .map(([word, count]) => ({ word, count }))
                .sort((a, b) => b.count - a.count),
            negative: Object.entries(negativeWords)
                .map(([word, count]) => ({ word, count }))
                .sort((a, b) => b.count - a.count)
        };
    }

    loadDestinationAnalysis() {
        this.populateDestinationFilter();
        this.applyDestinationFilters();
    }

    populateDestinationFilter() {
        const destinationFilter = document.getElementById('destinationFilter');
        if (!destinationFilter) return;

        const destinations = [...new Set(this.feedbackData.map(f => f.place))];
        
        destinationFilter.innerHTML = '<option value="">All Destinations</option>' +
            destinations.map(dest => `
                <option value="${dest}">${this.getPlaceName(dest)}</option>
            `).join('');
    }

    applyDestinationFilters() {
        const destinationFilter = document.getElementById('destinationFilter')?.value;
        const timeRangeFilter = document.getElementById('timeRangeFilter')?.value;

        let filteredData = [...this.feedbackData];

        // Filter by destination
        if (destinationFilter) {
            filteredData = filteredData.filter(f => f.place === destinationFilter);
        }

        // Filter by time range
        if (timeRangeFilter && timeRangeFilter !== 'all') {
            const days = parseInt(timeRangeFilter);
            const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
            filteredData = filteredData.filter(f => new Date(f.timestamp) >= cutoffDate);
        }

        this.renderDestinationPerformance(filteredData);
    }

    renderDestinationPerformance(data) {
        const container = document.getElementById('destinationPerformance');
        if (!container) return;

        const destinationStats = this.calculateDestinationStats(data);

        if (destinationStats.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: rgba(255, 183, 64, 0.6);">No data available for selected filters</p>';
            return;
        }

        const destinationsHTML = destinationStats.map(dest => `
            <div class="destination-card">
                <h4>${this.getPlaceName(dest.place)}</h4>
                <div class="destination-stats">
                    <div class="destination-stat">
                        <span class="label">Total Reviews</span>
                        <span class="value">${dest.totalReviews}</span>
                    </div>
                    <div class="destination-stat">
                        <span class="label">Avg Rating</span>
                        <span class="value">${dest.avgRating}/5</span>
                    </div>
                    <div class="destination-stat">
                        <span class="label">Positive Sentiment</span>
                        <span class="value">${dest.positiveSentiment}%</span>
                    </div>
                    <div class="destination-stat">
                        <span class="label">Recommendation Rate</span>
                        <span class="value">${dest.recommendationRate}%</span>
                    </div>
                </div>
                <div style="margin-top: 15px;">
                    <div style="font-size: 0.9em; color: rgba(255, 183, 64, 0.8);">
                        <strong>Top Themes:</strong> ${dest.topThemes.join(', ') || 'Various topics'}
                    </div>
                    ${dest.avgRating >= 4 ? 
                        '<div style="font-size: 0.9em; color: #4CAF50; margin-top: 5px;"><strong>Performance:</strong> Excellent</div>' :
                        dest.avgRating >= 3 ? 
                        '<div style="font-size: 0.9em; color: #ffb740; margin-top: 5px;"><strong>Performance:</strong> Good</div>' :
                        '<div style="font-size: 0.9em; color: #f44336; margin-top: 5px;"><strong>Performance:</strong> Needs Improvement</div>'
                    }
                </div>
            </div>
        `).join('');

        container.innerHTML = destinationsHTML;
    }

    calculateDestinationStats(data) {
        const destinationGroups = {};
        
        data.forEach(feedback => {
            if (!destinationGroups[feedback.place]) {
                destinationGroups[feedback.place] = [];
            }
            destinationGroups[feedback.place].push(feedback);
        });

        return Object.entries(destinationGroups).map(([place, feedbacks]) => {
            const totalReviews = feedbacks.length;
            const avgRating = (feedbacks.reduce((sum, f) => sum + f.rating, 0) / totalReviews).toFixed(1);
            const positiveSentiment = Math.round((feedbacks.filter(f => f.sentiment.sentiment === 'positive').length / totalReviews) * 100);
            const recommendationRate = Math.round((feedbacks.filter(f => f.recommendToOthers).length / totalReviews) * 100);
            
            // Extract common themes from feedback
            const topThemes = this.extractCommonThemes(feedbacks);

            return {
                place,
                totalReviews,
                avgRating,
                positiveSentiment,
                recommendationRate,
                topThemes
            };
        }).sort((a, b) => b.totalReviews - a.totalReviews);
    }

    extractCommonThemes(feedbacks) {
        const themes = {};
        const commonThemes = ['beautiful', 'clean', 'peaceful', 'crowded', 'expensive', 'service', 'food', 'staff', 'location', 'facilities'];
        
        feedbacks.forEach(feedback => {
            const words = feedback.feedback.toLowerCase().split(/\s+/);
            words.forEach(word => {
                const cleanWord = word.replace(/[^\w]/g, '');
                if (commonThemes.includes(cleanWord)) {
                    themes[cleanWord] = (themes[cleanWord] || 0) + 1;
                }
            });
        });

        return Object.entries(themes)
            .filter(([theme, count]) => count >= 2)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([theme]) => theme);
    }

    loadFeedbackList() {
        this.applyFeedbackFilters();
    }

    applyFeedbackFilters() {
        const searchTerm = document.getElementById('searchFeedback')?.value.toLowerCase() || '';
        const sentimentFilter = document.getElementById('sentimentFilterList')?.value || '';
        const ratingFilter = document.getElementById('ratingFilterList')?.value || '';

        this.filteredData = this.feedbackData.filter(feedback => {
            const matchesSearch = !searchTerm || 
                feedback.feedback.toLowerCase().includes(searchTerm) ||
                feedback.name.toLowerCase().includes(searchTerm) ||
                this.getPlaceName(feedback.place).toLowerCase().includes(searchTerm);
                
            const matchesSentiment = !sentimentFilter || feedback.sentiment.sentiment === sentimentFilter;
            const matchesRating = !ratingFilter || feedback.rating.toString() === ratingFilter;

            return matchesSearch && matchesSentiment && matchesRating;
        });

        this.renderFeedbackTable();
    }

    renderFeedbackTable() {
        const container = document.getElementById('feedbackTable');
        if (!container) return;

        const startIndex = (this.currentPage - 1) * this.itemsPerPage;
        const endIndex = startIndex + this.itemsPerPage;
        const pageData = this.filteredData.slice(startIndex, endIndex);

        if (pageData.length === 0) {
            container.innerHTML = '<p style="text-align: center; padding: 40px; color: rgba(255, 183, 64, 0.6);">No feedback matches the current filters</p>';
            this.renderPagination();
            return;
        }

        const tableHTML = `
            <table class="feedback-table">
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Destination</th>
                        <th>Rating</th>
                        <th>Sentiment</th>
                        <th>Date</th>
                        <th>Feedback</th>
                    </tr>
                </thead>
                <tbody>
                    ${pageData.map(feedback => `
                        <tr>
                            <td>
                                <strong>${feedback.name}</strong><br>
                                <small style="color: rgba(255, 183, 64, 0.7);">${feedback.email}</small>
                            </td>
                            <td>
                                <strong>${this.getPlaceName(feedback.place)}</strong><br>
                                <small style="color: rgba(255, 183, 64, 0.7);">${this.getVisitTypeName(feedback.visitType)}</small>
                            </td>
                            <td>
                                <div style="color: #ffb740; font-size: 1.2em;">
                                    ${'★'.repeat(feedback.rating)}${'☆'.repeat(5-feedback.rating)}
                                </div>
                                <small>${feedback.rating}/5</small>
                            </td>
                            <td>
                                <span class="sentiment-badge sentiment-${feedback.sentiment.sentiment}">
                                    ${feedback.sentiment.sentiment}
                                </span>
                                <br>
                                <small style="color: rgba(255, 183, 64, 0.7);">${feedback.sentiment.confidence}% confidence</small>
                            </td>
                            <td>
                                <strong>${feedback.date}</strong><br>
                                <small style="color: rgba(255, 183, 64, 0.7);">${feedback.time}</small>
                            </td>
                            <td>
                                <div style="max-width: 300px; max-height: 100px; overflow-y: auto; line-height: 1.4;">
                                    ${feedback.feedback}
                                </div>
                                ${feedback.recommendToOthers ? '<br><small style="color: #4CAF50;">Would recommend</small>' : '<br><small style="color: rgba(255, 183, 64, 0.6);">Would not recommend</small>'}
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;

        container.innerHTML = tableHTML;
        this.renderPagination();
    }

    renderPagination() {
        const container = document.getElementById('pagination');
        if (!container) return;

        const totalPages = Math.ceil(this.filteredData.length / this.itemsPerPage);
        
        if (totalPages <= 1) {
            container.innerHTML = '';
            return;
        }

        let paginationHTML = '';

        // Previous button
        paginationHTML += `
            <button ${this.currentPage === 1 ? 'disabled' : ''} onclick="adminDashboard.changePage(${this.currentPage - 1})">
                Previous
            </button>
        `;

        // Page numbers
        const startPage = Math.max(1, this.currentPage - 2);
        const endPage = Math.min(totalPages, this.currentPage + 2);

        if (startPage > 1) {
            paginationHTML += `<button onclick="adminDashboard.changePage(1)">1</button>`;
            if (startPage > 2) {
                paginationHTML += `<span style="color: rgba(255, 183, 64, 0.5);">...</span>`;
            }
        }

        for (let i = startPage; i <= endPage; i++) {
            paginationHTML += `
                <button class="${i === this.currentPage ? 'active' : ''}" onclick="adminDashboard.changePage(${i})">
                    ${i}
                </button>
            `;
        }

        if (endPage < totalPages) {
            if (endPage < totalPages - 1) {
                paginationHTML += `<span style="color: rgba(255, 183, 64, 0.5);">...</span>`;
            }
            paginationHTML += `<button onclick="adminDashboard.changePage(${totalPages})">${totalPages}</button>`;
        }

        // Next button
        paginationHTML += `
            <button ${this.currentPage === totalPages ? 'disabled' : ''} onclick="adminDashboard.changePage(${this.currentPage + 1})">
                Next
            </button>
        `;

        container.innerHTML = paginationHTML;
    }

    changePage(page) {
        this.currentPage = page;
        this.renderFeedbackTable();
    }

    loadReportsSection() {
        // Reports section is static HTML, no dynamic loading needed
        console.log('Reports section loaded');
    }

    // Utility functions
    getPlaceName(code) {
        const places = {
            'ranchi': 'Ranchi',
            'deoghar': 'Deoghar',
            'betla': 'Betla National Park',
            'hazaribagh': 'Hazaribagh Wildlife Sanctuary',
            'netarhat': 'Netarhat',
            'dhanbad': 'Dhanbad',
            'hundru': 'Hundru Falls',
            'dassam': 'Dassam Falls',
            'jonha': 'Jonha Falls',
            'palamu': 'Palamu Tiger Reserve',
            'rajrappa': 'Rajrappa Temple',
            'other': 'Other Location'
        };
        return places[code] || code;
    }

    getVisitTypeName(code) {
        const visitTypes = {
            'religious': 'Religious Tourism',
            'adventure': 'Adventure Tourism',
            'wildlife': 'Wildlife Tourism',
            'cultural': 'Cultural Tourism',
            'business': 'Business Travel',
            'family': 'Family Vacation',
            'leisure': 'Leisure Travel'
        };
        return visitTypes[code] || code;
    }

    getTimeAgo(date) {
        const now = new Date();
        const diffInMinutes = Math.floor((now - date) / (1000 * 60));
        
        if (diffInMinutes < 1) return 'Just now';
        if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
        
        const diffInHours = Math.floor(diffInMinutes / 60);
        if (diffInHours < 24) return `${diffInHours} hours ago`;
        
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays} days ago`;
        
        return date.toLocaleDateString('en-IN');
    }

    updateLastUpdated() {
        const lastUpdatedElement = document.getElementById('lastUpdateTime');
        if (lastUpdatedElement) {
            lastUpdatedElement.textContent = new Date().toLocaleString('en-IN');
        }
    }

    startAutoRefresh() {
        // Auto-refresh data every 5 minutes
        setInterval(() => {
            this.refreshData();
        }, 5 * 60 * 1000);
    }

    refreshData() {
        this.loadFeedbackData();
        this.loadSectionData(this.currentSection);
        this.showNotification('Data refreshed successfully', 'success');
    }

    exportReport() {
        if (this.feedbackData.length === 0) {
            this.showNotification('No data available to export', 'warning');
            return;
        }

        const reportData = {
            generatedAt: new Date().toISOString(),
            totalFeedback: this.feedbackData.length,
            overviewStats: this.calculateOverviewStats(),
            sentimentStats: this.calculateSentimentStats(),
            destinationPerformance: this.calculateDestinationStats(this.feedbackData),
            insights: this.generateSentimentInsights(),
            feedbackData: this.feedbackData
        };

        const dataStr = JSON.stringify(reportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `jharkhand_tourism_analytics_report_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showNotification('Analytics report exported successfully', 'success');
    }

    generateCustomReport() {
        const reportType = document.getElementById('reportType')?.value;
        const reportPeriod = document.getElementById('reportPeriod')?.value;
        const reportFormat = document.getElementById('reportFormat')?.value;

        if (!reportType || !reportPeriod || !reportFormat) {
            this.showNotification('Please select all report options', 'warning');
            return;
        }

        // Show processing
        const generateBtn = document.getElementById('generateReport');
        const originalText = generateBtn?.textContent;
        if (generateBtn) {
            generateBtn.textContent = 'Generating...';
            generateBtn.disabled = true;
        }

        try {
            // Filter data by period
            let filteredData = [...this.feedbackData];
            if (reportPeriod && reportPeriod !== 'all') {
                const days = parseInt(reportPeriod);
                const cutoffDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
                filteredData = filteredData.filter(f => new Date(f.timestamp) >= cutoffDate);
            }

            let reportData;
            switch (reportType) {
                case 'summary':
                    reportData = this.generateExecutiveSummary(filteredData);
                    break;
                case 'detailed':
                    reportData = this.generateDetailedAnalysis(filteredData);
                    break;
                case 'sentiment':
                    reportData = this.generateSentimentReport(filteredData);
                    break;
                case 'destination':
                    reportData = this.generateDestinationReport(filteredData);
                    break;
                default:
                    reportData = this.generateExecutiveSummary(filteredData);
            }

            this.downloadReport(reportData, reportFormat, reportType);

        } catch (error) {
            console.error('Error generating report:', error);
            this.showNotification('Error generating report', 'error');
        } finally {
            if (generateBtn && originalText) {
                generateBtn.textContent = originalText;
                generateBtn.disabled = false;
            }
        }
    }

    generateExecutiveSummary(data) {
        const stats = this.calculateOverviewStats();
        const sentimentStats = this.calculateSentimentStats();
        
        return {
            title: 'Jharkhand Tourism - Executive Summary',
            period: this.getReportPeriod(),
            generatedAt: new Date().toISOString(),
            keyMetrics: {
                totalFeedback: data.length,
                averageRating: stats.averageRating,
                positiveSentiment: `${sentimentStats.positive.percent}%`,
                responseRate: `${stats.responseRate}%`
            },
            highlights: [
                `Total feedback received: ${data.length}`,
                `Average rating: ${stats.averageRating}/5`,
                `Positive sentiment: ${sentimentStats.positive.percent}%`,
                `Response rate: ${stats.responseRate}%`
            ],
            recommendations: this.generateRecommendations(data)
        };
    }

    generateDetailedAnalysis(data) {
        return {
            title: 'Jharkhand Tourism - Detailed Analysis',
            period: this.getReportPeriod(),
            generatedAt: new Date().toISOString(),
            overviewStats: this.calculateOverviewStats(),
            sentimentAnalysis: this.calculateSentimentStats(),
            destinationPerformance: this.calculateDestinationStats(data),
            insights: this.generateSentimentInsights(),
            recommendations: this.generateRecommendations(data),
            keywordAnalysis: this.extractKeywords(),
            feedbackSample: data.slice(0, 10)
        };
    }

    generateSentimentReport(data) {
        return {
            title: 'Jharkhand Tourism - Sentiment Analysis Report',
            period: this.getReportPeriod(),
            generatedAt: new Date().toISOString(),
            sentimentDistribution: this.calculateSentimentStats(),
            insights: this.generateSentimentInsights(),
            keywordAnalysis: this.extractKeywords(),
            sentimentTrends: this.calculateSentimentTrend(
                data.slice(0, Math.floor(data.length/2)), 
                data.slice(Math.floor(data.length/2))
            )
        };
    }

    generateDestinationReport(data) {
        return {
            title: 'Jharkhand Tourism - Destination Performance Report',
            period: this.getReportPeriod(),
            generatedAt: new Date().toISOString(),
            destinationStats: this.calculateDestinationStats(data),
            topPerformers: this.calculateDestinationStats(data).slice(0, 5),
            improvementAreas: this.calculateDestinationStats(data)
                .filter(dest => parseFloat(dest.avgRating) < 3.5)
                .sort((a, b) => parseFloat(a.avgRating) - parseFloat(b.avgRating))
        };
    }

    generateRecommendations(data) {
        const recommendations = [];
        const sentimentStats = this.calculateSentimentStats();
        
        if (sentimentStats.negative.percent > 30) {
            recommendations.push('High negative sentiment detected. Prioritize addressing common visitor complaints.');
        }
        
        if (sentimentStats.positive.percent > 70) {
            recommendations.push('Strong positive sentiment. Leverage success stories for marketing campaigns.');
        }
        
        const avgRating = data.reduce((sum, f) => sum + f.rating, 0) / data.length;
        if (avgRating < 3.5) {
            recommendations.push('Below-average ratings require immediate attention to service quality.');
        }

        if (avgRating >= 4.5) {
            recommendations.push('Excellent ratings indicate strong tourism performance. Maintain current standards.');
        }

        return recommendations.length > 0 ? recommendations : ['Continue current tourism initiatives and monitor feedback trends.'];
    }

    downloadReport(reportData, format, type) {
        const timestamp = new Date().toISOString().split('T')[0];
        const filename = `jharkhand_tourism_${type}_report_${timestamp}`;
        
        let content, mimeType, extension;
        
        switch (format) {
            case 'json':
                content = JSON.stringify(reportData, null, 2);
                mimeType = 'application/json';
                extension = 'json';
                break;
            case 'csv':
                content = this.convertToCSV(reportData);
                mimeType = 'text/csv';
                extension = 'csv';
                break;
            default:
                content = JSON.stringify(reportData, null, 2);
                mimeType = 'application/json';
                extension = 'json';
        }

        const blob = new Blob([content], { type: mimeType });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `${filename}.${extension}`;
        link.click();

        this.showNotification(`${type} report generated and downloaded successfully`, 'success');
    }

    convertToCSV(data) {
        if (!this.feedbackData.length) return 'No data available';
        
        const headers = ['Name', 'Email', 'Place', 'Visit Type', 'Rating', 'Sentiment', 'Confidence', 'Date', 'Feedback', 'Recommend'];
        const rows = this.feedbackData.map(feedback => [
            feedback.name,
            feedback.email,
            this.getPlaceName(feedback.place),
            this.getVisitTypeName(feedback.visitType),
            feedback.rating,
            feedback.sentiment.sentiment,
            feedback.sentiment.confidence,
            feedback.date,
            `"${feedback.feedback.replace(/"/g, '""')}"`,
            feedback.recommendToOthers ? 'Yes' : 'No'
        ]);

        return [headers, ...rows].map(row => row.join(',')).join('\n');
    }

    backupData() {
        if (this.feedbackData.length === 0) {
            this.showNotification('No data available to backup', 'warning');
            return;
        }

        const backupData = {
            timestamp: new Date().toISOString(),
            feedbackData: this.feedbackData,
            version: '1.0',
            totalRecords: this.feedbackData.length
        };

        const dataStr = JSON.stringify(backupData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `jharkhand_tourism_backup_${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        this.showNotification('Data backup created successfully', 'success');
    }

    clearOldData() {
        if (this.feedbackData.length === 0) {
            this.showNotification('No data available to clear', 'info');
            return;
        }

        const confirmation = confirm('This will permanently delete feedback older than 365 days. Continue?');
        if (!confirmation) return;

        const oneYearAgo = new Date(Date.now() - 365 * 24 * 60 * 60 * 1000);
        const originalCount = this.feedbackData.length;
        
        this.feedbackData = this.feedbackData.filter(f => new Date(f.timestamp) >= oneYearAgo);
        localStorage.setItem('jharkhandFeedback', JSON.stringify(this.feedbackData));
        
        const deletedCount = originalCount - this.feedbackData.length;
        this.refreshData();
        
        this.showNotification(`Deleted ${deletedCount} old feedback entries`, 'info');
    }

    resetAnalytics() {
        const confirmation = confirm('This will permanently delete ALL feedback data. This action cannot be undone. Continue?');
        if (!confirmation) return;

        const doubleConfirmation = confirm('Are you absolutely sure? This will delete all analytics data permanently.');
        if (!doubleConfirmation) return;

        localStorage.removeItem('jharkhandFeedback');
        this.feedbackData = [];
        this.filteredData = [];
        this.refreshData();
        
        this.showNotification('All analytics data has been reset', 'warning');
    }

    showNotification(message, type = 'info') {
        let notification = document.getElementById('adminNotification');
        if (!notification) {
            notification = document.createElement('div');
            notification.id = 'adminNotification';
            notification.className = 'notification';
            document.body.appendChild(notification);
        }
        
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 4000);
    }

    getReportPeriod() {
        const period = document.getElementById('reportPeriod')?.value;
        const periodNames = {
            '7': 'Last 7 days',
            '30': 'Last 30 days',
            '90': 'Last 3 months',
            '365': 'Last year',
            'all': 'All time'
        };
        return periodNames[period] || 'All time';
    }
}

// Initialize the admin dashboard when the page loads
let adminDashboard;
document.addEventListener('DOMContentLoaded', () => {
    adminDashboard = new TourismAdminDashboard();
});
