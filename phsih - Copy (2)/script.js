// Global State Management
const AppState = {
    currentSection: 'home',
    accessibilitySettings: {
        highContrast: false,
        colorBlindMode: false,
        largeCursor: false,
        fontSize: 0, // -2 to +3
        screenReader: false,
        voiceControl: false,
        soundEffects: true,
        keyboardMode: false
    },
    currentAudio: null,
    chatOpen: false,
    itinerary: [],
    destinations: [],
    speechSynthesis: window.speechSynthesis,
    recognition: null,
    currentUtterance: null,
    fabMenuOpen: false
};
// Toolbar Show/Hide on Scroll Logic - ADD THIS ENTIRE BLOCK
let lastScrollTop = 0;
let isToolbarVisible = true;

// Disable toolbar scroll behavior
function handleToolbarScroll() { /* disabled */ }

// Remove any previous listener if present
try { window.removeEventListener('scroll', handleToolbarScroll); } catch (e) {}

// Add scroll event listener
window.addEventListener('scroll', handleToolbarScroll);


// Audio Content Database
const AudioContent = {
    netarhat: {
        title: "Netarhat - Queen of Chotanagpur",
        description: `Welcome to Netarhat, standing majestically at 1128 meters above sea level. Known as the Queen of Chotanagpur, this hill station offers breathtaking panoramic views across the plateau. 

        The accessible sunrise viewpoint features concrete pathways with gentle slopes and safety handrails, making it wheelchair friendly. As dawn breaks, watch the golden sun paint the sky in brilliant hues of orange and red, casting long shadows across the forest canopy below.

        The viewing area includes tactile guidance strips for visually impaired visitors, and audio descriptions are available in Hindi, English, and local tribal languages. Accessible restrooms with grab bars are located 50 meters from the main viewpoint.

        The cool mountain breeze carries the scent of pine and sal trees, while the panoramic view stretches for kilometers across the Chotanagpur plateau. During clear weather, you can see the distant hills of neighboring states.

        Facilities include accessible parking spaces, ramp access to viewing areas, and emergency call points with both audio and visual alerts. The site is open from 5 AM to 7 PM, with the best sunrise views between 5:30 to 6:30 AM.`,
        duration: "3 minutes 30 seconds",
        soundEffects: ["wind", "birds", "nature"]
    },
    betla: {
        title: "Betla National Park - Wildlife Paradise",
        description: `Enter the pristine wilderness of Betla National Park, spanning 979 square kilometers of dense forest ecosystem. This protected sanctuary is home to magnificent Bengal tigers, Asian elephants, and over 180 species of birds.

        Our accessible safari vehicles are specially modified with hydraulic wheelchair lifts and enhanced audio systems. As we journey through the sal and bamboo forests, listen for the distant trumpet of elephants moving through the undergrowth.

        The park's soundscape is rich and varied. You might hear the haunting roar of a tiger echoing through the forest, the chattering of langur monkeys in the canopy above, or the melodic calls of hornbills and peacocks.

        The visitor center features tactile exhibits about local wildlife, Braille information panels, and audio guides in multiple languages. Sign language interpreters are available for group visits with advance booking.

        Conservation efforts here protect not just wildlife, but also the traditional knowledge of local tribal communities who have lived in harmony with these forests for generations. The park represents a successful model of inclusive eco-tourism where accessibility meets conservation.`,
        duration: "4 minutes 15 seconds",
        soundEffects: ["elephant", "tiger", "birds", "forest"]
    },
    hundru: {
        title: "Hundru Falls - Nature's Thunder",
        description: `Experience the raw power of Hundru Falls, where the Subarnarekha River plunges 98 meters into a rocky gorge below. The thunderous roar of cascading water creates a natural symphony that can be heard from kilometers away.

        Our accessible viewing platform provides safe, barrier-free access to optimal viewing positions. Built with non-slip surfaces and safety railings, the platform accommodates wheelchairs and offers seating areas for visitors who need to rest.

        Feel the cool mist on your face as millions of liters of water crash into the rocky pool below. The sound varies dramatically with the seasons - from a gentle whisper during dry months to a deafening roar during monsoons.

        Tactile pathway markers guide visually impaired visitors safely along designated routes. The enhanced audio experience includes directional sound markers that help visitors orient themselves relative to the falls.

        The surrounding area features accessible restrooms, covered waiting areas, and emergency communication points. Local guides trained in accessibility assistance are available to provide detailed descriptions of the geological formations and the cultural significance of the falls to local tribal communities.

        The best visiting times are early morning or late afternoon when the light creates beautiful rainbows in the mist.`,
        duration: "5 minutes",
        soundEffects: ["waterfall", "water", "echo", "mist"]
    },
    deoghar: {
        title: "Deoghar Temple Complex - Spiritual Journey",
        description: `Welcome to Deoghar, one of the most sacred pilgrimage sites in India, home to the famous Baidyanath Temple dedicated to Lord Shiva. This ancient temple complex attracts millions of devotees annually during the holy month of Shravan.

        The main temple features accessible entrances with ramp access and designated wheelchair pathways. Audio guides provide spiritual commentary and explain the significance of various rituals and architectural features.

        Listen to the resonant sound of temple bells, the chanting of Sanskrit mantras, and the collective prayers of thousands of devotees. The spiritual atmosphere is enhanced by the fragrance of incense and flowers offered to the deity.

        Sign language interpreters are available for deaf visitors during major festivals and ceremonies. The temple management provides tactile maps showing the layout of the 22 temples within the complex.

        Cultural interpretation services help visitors understand the rich traditions, mythology, and historical significance of the site. Accessible accommodation and dining facilities are available nearby, with many establishments trained in disability awareness.

        The temple complex represents not just spiritual significance, but also architectural heritage, with intricate carvings and sculptures that tell stories from Hindu mythology.`,
        duration: "6 minutes",
        soundEffects: ["bells", "chanting", "crowd", "spirituality"]
    }
};

// Feature Options for Accessibility
const FeatureOptions = {
    mobility: [
        "♿ Wheelchair Ramps",
        "🚗 Accessible Parking",
        "🛗 Wheelchair Lift",
        "🚽 Accessible Restrooms",
        "🛤️ Paved Pathways",
        "🪑 Rest Seating Areas",
        "🚪 Wide Doorways",
        "🛏️ Accessible Accommodation"
    ],
    visual: [
        "🔊 Audio Descriptions",
        "👆 Braille Signage",
        "🐕 Guide Dog Friendly",
        "🤲 Tactile Pathways",
        "📱 Voice Navigation App",
        "🔆 High Contrast Signage",
        "📻 Audio Tour Guide",
        "🗣️ Live Audio Commentary"
    ],
    hearing: [
        "👥 Sign Language Interpreter",
        "📱 Visual Alert System",
        "📝 Written Information",
        "📺 Video Guides with Subtitles",
        "💡 Visual Emergency Alerts",
        "📲 Text-Based Communication",
        "🖥️ Digital Information Boards",
        "👀 Visual Tour Guides"
    ],
    cognitive: [
        "📋 Simple Instructions",
        "🗺️ Easy Navigation Maps",
        "👥 Companion Guide Support",
        "📱 Step-by-Step App Guide",
        "🕒 Flexible Timing",
        "📞 24/7 Support Helpline",
        "🎯 Clear Wayfinding",
        "📚 Multi-format Information"
    ]
};

// Chatbot Responses Database
const ChatbotResponses = {
    greetings: [
        "Hello! I'm your accessible travel assistant for Jharkhand. I can help you plan trips, find accessible destinations, or answer any questions about facilities. How can I assist you today?",
        "Namaste! Welcome to Jharkhand's accessible tourism platform. I'm here to help you discover barrier-free travel experiences. What would you like to know?",
        "Hi there! I'm your AI accessibility assistant. I can provide information about wheelchair access, audio guides, sign language services, and much more. How may I help you?"
    ],
    accessibility: {
        wheelchair: "Jharkhand offers excellent wheelchair accessibility! Netarhat has paved pathways with gentle slopes, Betla National Park provides modified safari vehicles with hydraulic lifts, and most major attractions have accessible restrooms and parking. Would you like specific details about any destination?",
        visual: "For visually impaired travelers, we offer comprehensive audio guides, tactile trail markers, Braille signage, and trained guides who provide detailed verbal descriptions. All major attractions have audio descriptions available in multiple languages. Which destination interests you most?",
        hearing: "Deaf and hard-of-hearing visitors can access sign language interpreters (with advance booking), visual alert systems, written guides, and video content with subtitles. Many attractions have vibration-based alert systems for emergencies. Can I help arrange these services for your visit?",
        cognitive: "We provide simple navigation maps, step-by-step guides, companion services, and flexible timing for visitors needing cognitive support. Our staff is trained in patience and clear communication. Would you like me to create a simplified itinerary for you?"
    },
    destinations: {
        netarhat: "Netarhat, the Queen of Chotanagpur, is fully wheelchair accessible with paved pathways, safety rails, and accessible facilities. The sunrise viewpoint offers breathtaking 360-degree views. Audio guides describe the landscape in vivid detail. Best visited between October to March for pleasant weather.",
        betla: "Betla National Park offers accessible wildlife experiences with specially modified safari vehicles, enhanced audio commentary, and accessible visitor centers. You might spot tigers, elephants, and exotic birds. The park has tactile nature trails and sign language guide services.",
        hundru: "Hundru Falls features an accessible viewing platform with safety barriers and tactile guides. The enhanced audio experience lets you feel the power of the 98-meter waterfall through sound and mist. Accessible facilities are within 100 meters of the viewing area.",
        deoghar: "Deoghar temple complex has accessible main temple entrance, audio spiritual guides, and cultural interpretation services. Sign language interpreters available for major ceremonies. The spiritual atmosphere is enhanced with audio descriptions of rituals and architecture."
    },
    services: {
        transport: "We provide wheelchair-accessible vehicles, hand-controlled cars for drivers with disabilities, and audio navigation systems. All vehicles have space for mobility aids and companion seating. Door-to-door accessible transport can be arranged with advance booking.",
        accommodation: "Accessible hotels feature roll-in showers, grab bars, wide doorways, accessible elevators, and emergency visual/audio alerts. Many properties have staff trained in disability awareness. I can help you find and book suitable accommodation.",
        guides: "Our trained accessible tourism guides specialize in various disabilities - mobility, visual, hearing, and cognitive support. They're certified in first aid and disability awareness. Sign language interpreters and companion guides are also available.",
        equipment: "Equipment rental includes wheelchairs, mobility scooters, hearing assistance devices, magnifiers, and walking aids. All equipment is sanitized and maintained regularly. Delivery to hotels or pick-up points available."
    },
    emergency: "Emergency services are accessible 24/7 with trained disability-aware staff. All emergency points have both audio and visual alerts. Medical assistance, accessible evacuation procedures, and disability-specific emergency equipment are available. Emergency contacts: Medical-108, Police-100, Tourist Helpline-1363."
};

// Initialize Application
// Initialize toolbar scroll behavior
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadUserPreferences();
    setupEventListeners();
    initializeAccessibilityFeatures();
    announcePageLoad();
    
    // Initialize toolbar behavior
    const toolbar = document.querySelector('.accessibility-toolbar');
    if (toolbar) {
        // Ensure toolbar is visible initially
        toolbar.classList.remove('hidden');
        isToolbarVisible = true;
    }
});


// App Initialization
function initializeApp() {
    console.log('Initializing Jharkhand Accessible Tourism Platform...');
    
    // Set up speech recognition if available
    setupSpeechRecognition();
    
    // Initialize sections
    showSection('home');
    
    // Load sample destinations data
    loadDestinationsData();
    
    // Setup accessibility announcements
    setTimeout(() => {
        announceToUser("Welcome to the fully accessible Jharkhand Tourism platform. Use the accessibility controls at the top of the page, or press Alt+H for help.");
    }, 2000);
}

// Speech Recognition Setup
function setupSpeechRecognition() {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        AppState.recognition = new SpeechRecognition();
        
        AppState.recognition.continuous = false;
        AppState.recognition.interimResults = false;
        AppState.recognition.lang = 'en-US';
        
        AppState.recognition.onresult = function(event) {
            const command = event.results[0][0].transcript.toLowerCase();
            processVoiceCommand(command);
        };
        
        AppState.recognition.onerror = function(event) {
            console.error('Speech recognition error:', event.error);
            announceToUser('Voice command not recognized. Please try again or speak more clearly.');
        };
        
        AppState.recognition.onend = function() {
            if (AppState.accessibilitySettings.voiceControl) {
                updateVoiceControlButton(false);
            }
        };
    } else {
        console.log('Speech recognition not supported in this browser');
    }
}

// Event Listeners Setup
function setupEventListeners() {
    // Keyboard navigation
    document.addEventListener('keydown', handleKeyboardNavigation);
    
    // Chat input enter key
    const chatInput = document.getElementById('chatInput');
    if (chatInput) {
        chatInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
                event.preventDefault();
                sendChatMessage();
            }
        });
    }
    
    // Form submissions
    const planningForm = document.getElementById('planningForm');
    if (planningForm) {
        planningForm.addEventListener('submit', function(event) {
            event.preventDefault();
            generateItinerary();
        });
    }
    
    // Modal close on backdrop click
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('modal')) {
            const modalId = event.target.id;
            if (modalId === 'addFeatureModal') {
                closeAddFeatureModal();
            }
        }
    });
    
    // Focus management
    setupFocusManagement();
}

// Focus Management Setup
function setupFocusManagement() {
    // Add focus indicators for keyboard navigation
    document.addEventListener('focusin', function(event) {
        if (AppState.accessibilitySettings.keyboardMode) {
            event.target.classList.add('keyboard-focus');
        }
    });
    
    document.addEventListener('focusout', function(event) {
        event.target.classList.remove('keyboard-focus');
    });
    
    // Skip navigation improvements
    const skipLink = document.querySelector('.skip-link');
    if (skipLink) {
        skipLink.addEventListener('click', function(event) {
            event.preventDefault();
            const mainContent = document.getElementById('main-content');
            if (mainContent) {
                mainContent.focus();
                mainContent.scrollIntoView();
                announceToUser('Jumped to main content');
            }
        });
    }
}

// Keyboard Navigation Handler
function handleKeyboardNavigation(event) {
    // Alt + shortcuts
    if (event.altKey) {
        switch(event.key.toLowerCase()) {
            case 'h':
                event.preventDefault();
                showQuickHelp();
                break;
            case 'c':
                event.preventDefault();
                toggleHighContrast();
                break;
            case 'v':
                event.preventDefault();
                toggleVoiceControl();
                break;
            case 'r':
                event.preventDefault();
                toggleScreenReader();
                break;
            case 'm':
                event.preventDefault();
                document.getElementById('main-content').focus();
                break;
            case '1':
                event.preventDefault();
                showSection('home');
                break;
            case '2':
                event.preventDefault();
                showSection('destinations');
                break;
            case '3':
                event.preventDefault();
                showSection('planning');
                break;
            case '4':
                event.preventDefault();
                showSection('services');
                break;
        }
    }
    
    // Escape key
    if (event.key === 'Escape') {
        closeAllModals();
        closeChatWidget();
        closeAudioPlayer();
    }
    
    // Tab navigation announcements
    if (event.key === 'Tab' && AppState.accessibilitySettings.screenReader) {
        setTimeout(() => {
            const focused = document.activeElement;
            if (focused && focused.getAttribute('aria-label')) {
                announceToUser(`Focused: ${focused.getAttribute('aria-label')}`);
            }
        }, 100);
    }
}

// Voice Command Processing
function processVoiceCommand(command) {
    announceToUser(`Processing: ${command}`);
    
    const cmd = command.toLowerCase();
    
    // Navigation commands
    if (cmd.includes('home') || cmd.includes('main page')) {
        showSection('home');
        announceToUser('Showing homepage');
    } else if (cmd.includes('destination') || cmd.includes('places')) {
        showSection('destinations');
        announceToUser('Showing accessible destinations');
    } else if (cmd.includes('plan') || cmd.includes('trip') || cmd.includes('itinerary')) {
        showSection('planning');
        announceToUser('Opening AI trip planner');
    } else if (cmd.includes('service') || cmd.includes('help')) {
        showSection('services');
        announceToUser('Showing accessible services');
    } else if (cmd.includes('transport') || cmd.includes('travel')) {
        showSection('transport');
        announceToUser('Showing transportation options');
    }
    
    // Accessibility commands
    else if (cmd.includes('contrast') || cmd.includes('black and white')) {
        toggleHighContrast();
    } else if (cmd.includes('bigger') || cmd.includes('larger text') || cmd.includes('increase')) {
        increaseFontSize();
    } else if (cmd.includes('smaller') || cmd.includes('decrease')) {
        decreaseFontSize();
    } else if (cmd.includes('read') || cmd.includes('speak')) {
        toggleScreenReader();
    }
    
    // Content commands
    else if (cmd.includes('netarhat')) {
        playDetailedAudio('netarhat');
    } else if (cmd.includes('betla') || cmd.includes('national park')) {
        playDetailedAudio('betla');
    } else if (cmd.includes('hundru') || cmd.includes('falls')) {
        playDetailedAudio('hundru');
    } else if (cmd.includes('deoghar') || cmd.includes('temple')) {
        playDetailedAudio('deoghar');
    }
    
    // Utility commands
    else if (cmd.includes('emergency') || cmd.includes('help emergency')) {
        activateEmergencyMode();
    } else if (cmd.includes('chat') || cmd.includes('assistant')) {
        openChatWidget();
    } else if (cmd.includes('stop') || cmd.includes('pause')) {
        stopAudio();
    }
    
    // General queries - pass to chatbot
    else {
        if (!AppState.chatOpen) {
            openChatWidget();
        }
        processChatMessage(command, true);
    }
}

// Section Navigation
function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.content-section');
    sections.forEach(section => {
        section.classList.remove('active');
        section.style.display = 'none';
    });
    
    // Show target section
    const targetSection = document.getElementById(`${sectionName}-panel`);
    if (targetSection) {
        targetSection.classList.add('active');
        targetSection.style.display = 'block';
    }
    
    // Update navigation buttons
    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-selected', 'false');
    });
    
    const activeBtn = document.getElementById(`${sectionName}-tab`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.setAttribute('aria-selected', 'true');
    }
    
    AppState.currentSection = sectionName;
    
    // Announce section change
    const sectionTitles = {
        'home': 'Homepage',
        'destinations': 'Accessible Destinations',
        'planning': 'AI Trip Planner',
        'marketplace': 'Local Marketplace',
        'services': 'Accessible Services',
        'transport': 'Transportation'
    };
    
    announceToUser(`Navigated to ${sectionTitles[sectionName] || sectionName}`);
    
    // Focus management
    if (targetSection) {
        const firstFocusable = targetSection.querySelector('button, input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (firstFocusable) {
            setTimeout(() => firstFocusable.focus(), 100);
        }
    }
}

// Accessibility Control Functions
function toggleHighContrast() {
    AppState.accessibilitySettings.highContrast = !AppState.accessibilitySettings.highContrast;
    document.body.classList.toggle('high-contrast', AppState.accessibilitySettings.highContrast);
    
    const btn = document.getElementById('contrast-btn');
    if (btn) {
        btn.textContent = AppState.accessibilitySettings.highContrast ? '🎨 Normal Colors' : '🎨 High Contrast';
        btn.setAttribute('aria-pressed', AppState.accessibilitySettings.highContrast);
    }
    
    announceToUser(AppState.accessibilitySettings.highContrast ? 'High contrast mode enabled' : 'High contrast mode disabled');
    saveUserPreferences();
    
    if (AppState.accessibilitySettings.soundEffects) {
        playAccessibilitySound('toggle');
    }
}

function toggleColorBlindMode() {
    AppState.accessibilitySettings.colorBlindMode = !AppState.accessibilitySettings.colorBlindMode;
    document.body.classList.toggle('color-blind-mode', AppState.accessibilitySettings.colorBlindMode);
    
    const btn = document.getElementById('colorblind-btn');
    if (btn) {
        btn.setAttribute('aria-pressed', AppState.accessibilitySettings.colorBlindMode);
    }
    
    announceToUser(AppState.accessibilitySettings.colorBlindMode ? 'Color blind friendly mode enabled' : 'Color blind friendly mode disabled');
    saveUserPreferences();
}

function toggleCursor() {
    AppState.accessibilitySettings.largeCursor = !AppState.accessibilitySettings.largeCursor;
    document.body.classList.toggle('large-cursor', AppState.accessibilitySettings.largeCursor);
    
    const btn = document.getElementById('cursor-btn');
    if (btn) {
        btn.setAttribute('aria-pressed', AppState.accessibilitySettings.largeCursor);
    }
    
    announceToUser(AppState.accessibilitySettings.largeCursor ? 'Large cursor enabled' : 'Normal cursor restored');
    saveUserPreferences();
}

function increaseFontSize() {
    if (AppState.accessibilitySettings.fontSize < 3) {
        AppState.accessibilitySettings.fontSize++;
        applyFontSize();
        announceToUser(`Font size increased to level ${AppState.accessibilitySettings.fontSize + 2}`);
        saveUserPreferences();
        
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('increase');
        }
    } else {
        announceToUser('Maximum font size reached');
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('error');
        }
    }
}

function decreaseFontSize() {
    if (AppState.accessibilitySettings.fontSize > -2) {
        AppState.accessibilitySettings.fontSize--;
        applyFontSize();
        announceToUser(`Font size decreased to level ${AppState.accessibilitySettings.fontSize + 2}`);
        saveUserPreferences();
        
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('decrease');
        }
    } else {
        announceToUser('Minimum font size reached');
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('error');
        }
    }
}

function applyFontSize() {
    const classes = ['font-size-small', 'font-size-normal', 'font-size-large', 'font-size-extra-large', 'font-size-huge'];
    classes.forEach(cls => document.body.classList.remove(cls));
    
    const sizeIndex = AppState.accessibilitySettings.fontSize + 2; // Convert -2 to 0, 3 to 5
    if (sizeIndex >= 0 && sizeIndex < classes.length) {
        document.body.classList.add(classes[sizeIndex]);
    }
}

function toggleScreenReader() {
    AppState.accessibilitySettings.screenReader = !AppState.accessibilitySettings.screenReader;
    
    const btn = document.getElementById('reader-btn');
    if (btn) {
        btn.textContent = AppState.accessibilitySettings.screenReader ? '🔊 Stop Reading' : '🔊 Screen Reader';
        btn.setAttribute('aria-pressed', AppState.accessibilitySettings.screenReader);
    }
    
    if (AppState.accessibilitySettings.screenReader) {
        announceToUser('Screen reader activated. Content will be read aloud automatically.');
        startAutoReading();
    } else {
        AppState.speechSynthesis.cancel();
        announceToUser('Screen reader deactivated');
    }
    
    saveUserPreferences();
}

function toggleVoiceControl() {
    if (!AppState.recognition) {
        announceToUser('Voice recognition not supported in this browser. Please use Chrome, Firefox, or Safari.');
        return;
    }
    
    AppState.accessibilitySettings.voiceControl = !AppState.accessibilitySettings.voiceControl;
    
    if (AppState.accessibilitySettings.voiceControl) {
        startVoiceControl();
    } else {
        stopVoiceControl();
    }
}

function startVoiceControl() {
    if (AppState.recognition) {
        try {
            AppState.recognition.start();
            updateVoiceControlButton(true);
            announceToUser('Voice navigation activated. Say commands like "show destinations", "plan trip", or "increase text size"');
            
            if (AppState.accessibilitySettings.soundEffects) {
                playAccessibilitySound('voice-start');
            }
        } catch (error) {
            console.error('Voice control start error:', error);
            announceToUser('Could not start voice control. Please try again.');
        }
    }
}

function stopVoiceControl() {
    if (AppState.recognition) {
        try {
            AppState.recognition.stop();
            updateVoiceControlButton(false);
            announceToUser('Voice navigation deactivated');
        } catch (error) {
            console.error('Voice control stop error:', error);
        }
    }
}

function updateVoiceControlButton(listening) {
    const btn = document.getElementById('voice-btn');
    if (btn) {
        btn.textContent = listening ? '🎤 Listening...' : '🎤 Voice Control';
        btn.setAttribute('aria-pressed', listening);
        btn.style.background = listening ? '#e74c3c' : '';
    }
}

function toggleSoundEffects() {
    AppState.accessibilitySettings.soundEffects = !AppState.accessibilitySettings.soundEffects;
    
    const btn = document.getElementById('sound-btn');
    if (btn) {
        btn.setAttribute('aria-pressed', AppState.accessibilitySettings.soundEffects);
    }
    
    announceToUser(AppState.accessibilitySettings.soundEffects ? 'Sound effects enabled' : 'Sound effects disabled');
    saveUserPreferences();
}

function enableKeyboardMode() {
    AppState.accessibilitySettings.keyboardMode = !AppState.accessibilitySettings.keyboardMode;
    
    const btn = document.getElementById('keyboard-btn');
    if (btn) {
        btn.setAttribute('aria-pressed', AppState.accessibilitySettings.keyboardMode);
    }
    
    if (AppState.accessibilitySettings.keyboardMode) {
        document.body.classList.add('keyboard-navigation');
        announceToUser('Keyboard navigation mode enabled. Use Tab to navigate, Enter or Space to activate, Alt+H for help.');
    } else {
        document.body.classList.remove('keyboard-navigation');
        announceToUser('Keyboard navigation mode disabled');
    }
    
    saveUserPreferences();
}

function testAudioSystem() {
    if (!AppState.speechSynthesis) {
        alert('Speech synthesis not supported in this browser. Please try Chrome, Firefox, or Safari.');
        return;
    }
    
    const testMessage = 'Audio system test successful! Speech synthesis is working properly. You can now enjoy audio descriptions, nature sounds, and voice guidance throughout your Jharkhand tourism experience.';
    
    speak(testMessage, {
        onstart: () => announceToUser('Testing audio system...'),
        onend: () => announceToUser('Audio test completed successfully!'),
        onerror: () => announceToUser('Audio test failed. Please check your device audio settings.')
    });
}

function resetAllSettings() {
    // Reset all accessibility settings
    AppState.accessibilitySettings = {
        highContrast: false,
        colorBlindMode: false,
        largeCursor: false,
        fontSize: 0,
        screenReader: false,
        voiceControl: false,
        soundEffects: true,
        keyboardMode: false
    };
    
    // Remove all classes
    const classes = ['high-contrast', 'color-blind-mode', 'large-cursor', 'font-size-small', 'font-size-normal', 'font-size-large', 'font-size-extra-large', 'font-size-huge', 'keyboard-navigation'];
    classes.forEach(cls => document.body.classList.remove(cls));
    
    // Reset buttons
    const buttons = ['contrast-btn', 'colorblind-btn', 'cursor-btn', 'reader-btn', 'voice-btn', 'sound-btn', 'keyboard-btn'];
    buttons.forEach(btnId => {
        const btn = document.getElementById(btnId);
        if (btn) {
            btn.setAttribute('aria-pressed', btnId === 'sound-btn' ? 'true' : 'false');
            // Reset button text
            if (btnId === 'contrast-btn') btn.textContent = '🎨 High Contrast';
            else if (btnId === 'reader-btn') btn.textContent = '🔊 Screen Reader';
            else if (btnId === 'voice-btn') btn.textContent = '🎤 Voice Control';
        }
    });
    
    // Stop any ongoing audio
    AppState.speechSynthesis.cancel();
    
    // Save preferences
    saveUserPreferences();
    
    announceToUser('All accessibility settings have been reset to default values');
}

// Audio Functions
function speak(text, options = {}) {
    if (!AppState.speechSynthesis) return;
    
    // Cancel any ongoing speech
    AppState.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options.rate || 0.8;
    utterance.pitch = options.pitch || 1;
    utterance.volume = options.volume || 1;
    
    // Set voice preferences
    const voices = AppState.speechSynthesis.getVoices();
    const preferredVoice = voices.find(voice => 
        voice.lang.includes('en') && 
        (voice.name.includes('Natural') || voice.name.includes('Premium'))
    ) || voices.find(voice => voice.lang.includes('en'));
    
    if (preferredVoice) {
        utterance.voice = preferredVoice;
    }
    
    // Set event handlers
    if (options.onstart) utterance.onstart = options.onstart;
    if (options.onend) utterance.onend = options.onend;
    if (options.onerror) utterance.onerror = options.onerror;
    
    AppState.currentUtterance = utterance;
    AppState.speechSynthesis.speak(utterance);
}

function announceToUser(message) {
    // Update screen reader announcement area
    const announcements = document.getElementById('screenReaderAnnouncements');
    if (announcements) {
        announcements.textContent = message;
    }
    
    // Speak if screen reader is active
    if (AppState.accessibilitySettings.screenReader) {
        speak(message);
    }
    
    // Log for debugging
    console.log('Announcement:', message);
}

function playDetailedAudio(location) {
    const audioData = AudioContent[location.toLowerCase()];
    
    if (!audioData) {
        announceToUser(`Audio description not available for ${location}`);
        return;
    }
    
    showAudioPlayer(audioData.title, audioData.description);
    speak(audioData.description, {
        onstart: () => {
            announceToUser(`Playing audio guide for ${location}. Duration: ${audioData.duration}`);
            updateAudioControls(true);
        },
        onend: () => {
            announceToUser('Audio guide completed. You can replay or close the audio player.');
            updateAudioControls(false);
        },
        onerror: (event) => {
            console.error('Audio playback error:', event);
            announceToUser('Audio playback error. Please try again or check your device settings.');
        }
    });
}

function playWaterfallExperience() {
    const waterfallExperience = `
    Close your eyes and immerse yourself in the thunderous power of Hundru Falls.
    
    Listen as the Subarnarekha River begins its dramatic 98-meter descent. The sound starts as a gentle rush of water, gradually building to a thunderous roar as millions of liters cascade over the rocky precipice.
    
    You can hear different layers of sound - the high-pitched spray as water hits the rocks below, the deep rumble of the main torrent, and the echo bouncing off the canyon walls creating a natural amphitheater.
    
    Feel the cool mist carried on the wind, refreshing your face as you stand safely on the accessible viewing platform. The sound varies with the seasons - during monsoons, it becomes an overwhelming symphony of nature's power.
    
    In the background, you might hear the calls of birds that nest in the cliff faces, and the rustle of vegetation nourished by the constant mist. This is Hundru Falls - not just a sight to behold, but a complete sensory experience that demonstrates the raw power and beauty of Jharkhand's natural heritage.
    `;

    showAudioPlayer("Hundru Falls - Complete Sensory Experience", waterfallExperience);
    speak(waterfallExperience, {
        rate: 0.7,
        onstart: () => announceToUser('Starting immersive Hundru Falls experience'),
        onend: () => announceToUser('Waterfall experience completed')
    });
}

function playNatureSounds(location) {
    let soundscape = '';
    
    if (location === 'betla') {
        soundscape = `
        Welcome to the acoustic landscape of Betla National Park, where nature's symphony unfolds across 979 square kilometers of pristine forest.
        
        As dawn breaks over the Chotanagpur plateau, the forest awakens with a chorus of sounds. Listen to the distant trumpeting of elephants as they move through the sal and bamboo forests, their massive feet rustling through fallen leaves.
        
        The air fills with the calls of over 180 bird species - the haunting cry of the Indian peafowl echoing across clearings, the rapid-fire drumming of woodpeckers against tree trunks, and the melodic songs of bulbuls and mynas greeting the morning sun.
        
        In the deeper forest, you might catch the low rumble of a tiger's roar - a sound that can carry for up to three kilometers, asserting territorial dominance. The rustle of undergrowth might reveal spotted deer grazing cautiously, always alert for predators.
        
        Wild boar snort and grunt as they forage for roots and tubers, while langur monkeys chatter excitedly in the canopy above, occasionally dropping fruits that thud softly on the forest floor.
        
        This soundscape represents the delicate balance of a thriving ecosystem, where every creature plays its part in the grand symphony of wilderness conservation.
        `;
    }
    
    showAudioPlayer("Betla National Park - Nature Soundscape", soundscape);
    speak(soundscape, {
        rate: 0.7,
        onstart: () => announceToUser('Playing Betla National Park nature soundscape'),
        onend: () => announceToUser('Nature soundscape completed')
    });
}

function playAccessibilitySound(type) {
    if (!AppState.accessibilitySettings.soundEffects) return;
    
    // Create simple beep sounds for different actions
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    let frequency, duration;
    
    switch(type) {
        case 'success':
            frequency = 800;
            duration = 200;
            break;
        case 'error':
            frequency = 300;
            duration = 400;
            break;
        case 'toggle':
            frequency = 600;
            duration = 150;
            break;
        case 'increase':
            frequency = 700;
            duration = 100;
            break;
        case 'decrease':
            frequency = 500;
            duration = 100;
            break;
        case 'voice-start':
            frequency = 1000;
            duration = 300;
            break;
        default:
            frequency = 600;
            duration = 150;
    }
    
    oscillator.frequency.setValueAtTime(frequency, audioContext.currentTime);
    oscillator.type = 'sine';
    
    gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration / 1000);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + duration / 1000);
}

// Audio Player Functions
function showAudioPlayer(title, description) {
    const player = document.getElementById('audioPlayer');
    const titleElement = document.getElementById('audioTitle');
    const descElement = document.getElementById('audioDescription');
    
    if (player && titleElement && descElement) {
        titleElement.textContent = title;
        descElement.textContent = description.substring(0, 200) + '...';
        player.style.display = 'block';
        
        // Focus on player for accessibility
        setTimeout(() => {
            const firstButton = player.querySelector('button');
            if (firstButton) firstButton.focus();
        }, 100);
    }
}

function closeAudioPlayer() {
    const player = document.getElementById('audioPlayer');
    if (player) {
        player.style.display = 'none';
    }
    stopAudio();
    announceToUser('Audio player closed');
}

function pauseAudio() {
    AppState.speechSynthesis.pause();
    const pauseBtn = document.getElementById('pauseBtn');
    const resumeBtn = document.getElementById('resumeBtn');
    
    if (pauseBtn) pauseBtn.style.display = 'none';
    if (resumeBtn) resumeBtn.style.display = 'inline-block';
    
    announceToUser('Audio paused');
}

function resumeAudio() {
    AppState.speechSynthesis.resume();
    const pauseBtn = document.getElementById('pauseBtn');
    const resumeBtn = document.getElementById('resumeBtn');
    
    if (pauseBtn) pauseBtn.style.display = 'inline-block';
    if (resumeBtn) resumeBtn.style.display = 'none';
    
    announceToUser('Audio resumed');
}

function stopAudio() {
    AppState.speechSynthesis.cancel();
    isCurrentlyReading = false;
    currentItineraryUtterance = null;
    
    // Update all read buttons
    const allButtons = document.querySelectorAll('button');
    allButtons.forEach(btn => {
        if (btn.textContent.includes('Stop Reading') || btn.textContent.includes('⏹️')) {
            btn.textContent = '🔊 Read Aloud';
            btn.innerHTML = '🔊 Read Aloud';
        }
    });
    
    updateAudioControls(false);
    announceToUser('All audio stopped');
}


function replayAudio() {
    if (AppState.currentUtterance) {
        AppState.speechSynthesis.cancel();
        setTimeout(() => {
            AppState.speechSynthesis.speak(AppState.currentUtterance);
        }, 100);
        announceToUser('Replaying audio from beginning');
    }
}

function changeSpeed(speed) {
    const speedDisplay = document.getElementById('speedDisplay');
    if (speedDisplay) {
        speedDisplay.textContent = speed + 'x';
    }
    
    if (AppState.currentUtterance) {
        AppState.currentUtterance.rate = parseFloat(speed);
        announceToUser(`Playback speed changed to ${speed}x`);
    }
}

function updateAudioControls(playing) {
    const pauseBtn = document.getElementById('pauseBtn');
    const resumeBtn = document.getElementById('resumeBtn');
    
    if (pauseBtn) pauseBtn.style.display = playing ? 'inline-block' : 'none';
    if (resumeBtn) resumeBtn.style.display = 'none';
}

// Trip Planning Functions
function generateItinerary() {
    const formData = new FormData(document.getElementById('planningForm'));
    const preferences = {
        mobility: formData.getAll('mobility'),
        sensory: formData.getAll('sensory'),
        interests: formData.getAll('interests'),
        duration: formData.get('duration'),
        budget: formData.get('budget'),
        groupSize: formData.get('groupSize')
    };
    
    if (!preferences.duration) {
        announceToUser('Please select a trip duration');
        document.getElementById('duration').focus();
        return;
    }
    
    showLoadingOverlay();
    announceToUser('Generating your personalized accessible itinerary...');
    
    // Simulate AI processing
    setTimeout(() => {
        const itinerary = createPersonalizedItinerary(preferences);
        displayItinerary(itinerary);
        hideLoadingOverlay();
        announceToUser('Your personalized accessible itinerary has been generated');
    }, 3000);
}

function createPersonalizedItinerary(preferences) {
    const itinerary = {
        title: "Your Personalized Accessible Jharkhand Adventure",
        duration: preferences.duration,
        accessibility: [...preferences.mobility, ...preferences.sensory],
        budget: preferences.budget,
        groupSize: preferences.groupSize,
        days: []
    };
    
    // Generate itinerary based on preferences
    if (preferences.duration === 'full-day' || preferences.duration === 'half-day') {
        itinerary.days = generateSingleDayItinerary(preferences);
    } else if (preferences.duration === '2-days') {
        itinerary.days = generateTwoDayItinerary(preferences);
    } else if (preferences.duration === '3-days') {
        itinerary.days = generateThreeDayItinerary(preferences);
    } else if (preferences.duration === 'week') {
        itinerary.days = generateWeekItinerary(preferences);
    }
    
    return itinerary;
}

function generateSingleDayItinerary(preferences) {
    const days = [{
        day: 1,
        title: "Accessible Jharkhand Highlights",
        activities: [],
        accessibility: [],
        transport: "Accessible vehicle with wheelchair lift",
        meals: "Lunch at accessible restaurant with audio menu"
    }];
    
    // Add activities based on mobility needs
    if (preferences.mobility.includes('wheelchair')) {
        days[0].activities = [
            "Morning: Netarhat sunrise viewpoint with wheelchair-accessible pathways",
            "Afternoon: Visit accessible tribal cultural center with audio guides",
            "Evening: Relaxing time at accessible accommodation with spa facilities"
        ];
        days[0].accessibility = [
            "Wheelchair ramps and accessible pathways throughout",
            "Accessible restrooms at all locations",
            "Vehicle with hydraulic wheelchair lift"
        ];
    }
    
    // Add activities based on interests
    if (preferences.interests.includes('nature')) {
        days[0].activities.push("Nature photography session with accessible viewpoints");
    }
    
    if (preferences.interests.includes('culture')) {
        days[0].activities.push("Interactive tribal culture session with sign language interpreter");
    }
    
    return days;
}

function generateTwoDayItinerary(preferences) {
    return [
        {
            day: 1,
            title: "Natural Wonders & Accessibility",
            activities: [
                "Morning: Netarhat sunrise with accessible viewing platform",
                "Afternoon: Hundru Falls accessible viewing experience",
                "Evening: Local market visit with accessibility guide"
            ],
            accessibility: [
                "All locations wheelchair accessible",
                "Audio descriptions available",
                "Sign language interpreter on request"
            ],
            transport: "Accessible transport throughout the day",
            meals: "Breakfast and lunch included at accessible venues"
        },
        {
            day: 2,
            title: "Wildlife & Cultural Immersion",
            activities: [
                "Morning: Betla National Park accessible safari",
                "Afternoon: Tribal village visit with cultural interpretation",
                "Evening: Traditional music performance with audio enhancement"
            ],
            accessibility: [
                "Modified safari vehicle with wheelchair access",
                "Enhanced audio for wildlife commentary",
                "Cultural activities adapted for all abilities"
            ],
            transport: "Continued accessible transport",
            meals: "Traditional tribal cuisine at accessible restaurants"
        }
    ];
}

function generateThreeDayItinerary(preferences) {
    return [
        {
            day: 1,
            title: "Arrival & Netarhat Experience",
            activities: [
                "Morning: Arrival and accessible accommodation check-in",
                "Afternoon: Netarhat orientation tour with audio guide",
                "Evening: Sunset viewing with enhanced accessibility features"
            ],
            accessibility: ["Full wheelchair accessibility", "Audio guides in multiple languages"],
            transport: "Airport/station pickup with accessible vehicle",
            meals: "Welcome lunch and dinner at accessible restaurants"
        },
        {
            day: 2,
            title: "Wildlife Adventure at Betla",
            activities: [
                "Early morning: Accessible safari at Betla National Park",
                "Late morning: Wildlife interpretation center visit",
                "Afternoon: Nature trail with tactile guidance system",
                "Evening: Wildlife photography workshop for all abilities"
            ],
            accessibility: ["Modified safari vehicles", "Tactile nature trails", "Enhanced audio wildlife commentary"],
            transport: "Comfortable accessible transport to/from Betla",
            meals: "Picnic lunch and dinner with local specialties"
        },
        {
            day: 3,
            title: "Cultural Heritage & Waterfalls",
            activities: [
                "Morning: Deoghar temple complex with accessibility features",
                "Afternoon: Hundru Falls comprehensive sensory experience",
                "Evening: Traditional cultural performance with accessibility accommodations"
            ],
            accessibility: ["Temple accessibility features", "Waterfall viewing platform", "Cultural event accommodations"],
            transport: "Final day accessible transport",
            meals: "Traditional breakfast and farewell lunch"
        }
    ];
}

function generateWeekItinerary(preferences) {
    const weekItinerary = generateThreeDayItinerary(preferences);
    
    // Add additional days
    weekItinerary.push(
        {
            day: 4,
            title: "Adventure Sports & Accessibility",
            activities: [
                "Morning: Accessible adventure activities (adapted rock climbing/zip-lining)",
                "Afternoon: Therapeutic spa treatments",
                "Evening: Bonfire with accessible seating arrangements"
            ],
            accessibility: ["Adapted adventure equipment", "Therapeutic accessibility services"],
            transport: "Specialized transport for activities",
            meals: "Energy meals and spa cuisine"
        },
        {
            day: 5,
            title: "Local Communities & Crafts",
            activities: [
                "Morning: Visit tribal artisan workshops with accessibility modifications",
                "Afternoon: Hands-on craft session adapted for all abilities",
                "Evening: Community dinner with cultural exchange"
            ],
            accessibility: ["Workshop accessibility", "Adapted craft tools", "Inclusive community activities"],
            transport: "Community transport with accessibility features",
            meals: "Community meals with dietary accommodations"
        },
        {
            day: 6,
            title: "Wellness & Relaxation",
            activities: [
                "Morning: Accessible yoga and meditation sessions",
                "Afternoon: Therapeutic treatments and wellness activities",
                "Evening: Peaceful nature contemplation with audio enhancement"
            ],
            accessibility: ["Accessible wellness facilities", "Modified yoga equipment", "Audio meditation guides"],
            transport: "Gentle transport for wellness activities",
            meals: "Wellness-focused nutrition"
        },
        {
            day: 7,
            title: "Farewell & Reflection",
            activities: [
                "Morning: Final accessible destination visit",
                "Afternoon: Souvenir shopping with assistance",
                "Evening: Farewell ceremony and departure"
            ],
            accessibility: ["Shopping assistance", "Departure accessibility support"],
            transport: "Departure transport to airport/station",
            meals: "Farewell breakfast and departure snacks"
        }
    );
    
    return weekItinerary;
}

function displayItinerary(itinerary) {
    const resultsDiv = document.getElementById('itineraryResults');
    const contentDiv = document.getElementById('itineraryContent');
    
    if (!resultsDiv || !contentDiv) return;
    
    let html = `
        <div class="itinerary-header">
            <h4>${itinerary.title}</h4>
            <div class="itinerary-meta">
                <p><strong>Duration:</strong> ${itinerary.duration}</p>
                <p><strong>Group Size:</strong> ${itinerary.groupSize}</p>
                <p><strong>Budget Range:</strong> ${itinerary.budget}</p>
                <p><strong>Accessibility Features:</strong> ${itinerary.accessibility.join(', ')}</p>
            </div>
        </div>
        
        <div class="itinerary-timeline">
    `;
    
    itinerary.days.forEach((day, index) => {
        html += `
            <div class="day-plan" tabindex="0">
                <div class="day-header">
                    <h5>Day ${day.day}: ${day.title}</h5>
                </div>
                <div class="day-content">
                    <div class="activities-section">
                        <h6>Activities</h6>
                        <ul class="activities-list">
                            ${day.activities.map(activity => `<li>${activity}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="accessibility-section">
                        <h6>Accessibility Features</h6>
                        <ul class="accessibility-list">
                            ${day.accessibility.map(feature => `<li>✓ ${feature}</li>`).join('')}
                        </ul>
                    </div>
                    
                    <div class="logistics-section">
                        <p><strong>Transport:</strong> ${day.transport}</p>
                        <p><strong>Meals:</strong> ${day.meals}</p>
                    </div>
                </div>
                <div class="day-actions">
                    <button class="action-btn tertiary" onclick="customizeDay(${day.day})" aria-label="Customize day ${day.day} activities">
                        🔧 Customize Day
                    </button>
                    <button class="action-btn tertiary" onclick="speakDayPlan(${index})" aria-label="Read day ${day.day} plan aloud">
                        🔊 Read Aloud
                    </button>
                </div>
            </div>
        `;
    });
    
    html += `
        </div>
        
        <div class="itinerary-summary">
            <h6>Trip Summary</h6>
            <p>This ${itinerary.duration} accessible adventure through Jharkhand has been customized for your specific needs, featuring ${itinerary.days.length} days of barrier-free exploration, cultural immersion, and natural wonders.</p>
            
            <div class="emergency-info">
                <h6>Emergency Accessibility Support</h6>
                <p>24/7 accessible emergency support: Medical (108), Police (100), Tourist Helpline (1363)</p>
                <p>All locations have disability-aware staff and emergency procedures.</p>
            </div>
        </div>
    `;
    
    contentDiv.innerHTML = html;
    resultsDiv.style.display = 'block';
    
    // Scroll to results
    resultsDiv.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Focus on results for accessibility
    setTimeout(() => {
        resultsDiv.focus();
    }, 500);
}

function customizeDay(dayNumber) {
    announceToUser(`Customization options for day ${dayNumber} would open here`);
}

function downloadItinerary() {
    const itineraryData = document.getElementById('itineraryContent').textContent;
    
    const content = `
JHARKHAND ACCESSIBLE TOURISM ITINERARY

Generated on: ${new Date().toLocaleDateString()}

${itineraryData}

ACCESSIBILITY SERVICES INCLUDED:
- 24/7 accessible emergency support
- Trained accessibility guides
- Modified transportation
- Wheelchair and mobility aid access
- Audio descriptions and guides
- Sign language interpreter services
- Accessible accommodation
- Dietary accommodation support

CONTACT INFORMATION:
Emergency Medical: 108
Emergency Police: 100
Tourist Helpline: 1363
Accessibility Support: accessibility@jharkhandtourism.gov.in

This itinerary has been specifically designed for accessible tourism.
All locations and activities have been verified for accessibility compliance.

For modifications or special requirements, contact our accessibility team.
    `;
    
    const blob = new Blob([content], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jharkhand-accessible-itinerary.txt';
    a.click();
    window.URL.revokeObjectURL(url);
    
    announceToUser('Accessible itinerary downloaded successfully');
}

function shareItinerary() {
    if (navigator.share) {
        const itineraryText = document.getElementById('itineraryContent').textContent;
        navigator.share({
            title: 'My Accessible Jharkhand Trip',
            text: itineraryText.substring(0, 200) + '...',
            url: window.location.href
        });
    } else {
        // Fallback for browsers without Web Share API
        const shareText = `Check out my accessible Jharkhand tourism itinerary: ${window.location.href}`;
        if (navigator.clipboard) {
            navigator.clipboard.writeText(shareText);
            announceToUser('Itinerary link copied to clipboard');
        } else {
            announceToUser('Sharing not supported in this browser');
        }
    }
}

// Global state for read aloud functionality
let isCurrentlyReading = false;
let currentItineraryUtterance = null;

function speakItinerary() {
    // Find the read aloud button
    const readButtons = document.querySelectorAll('button');
    let readBtn = null;
    
    for (let btn of readButtons) {
        if (btn.textContent.includes('Read Aloud') || btn.textContent.includes('Stop Reading')) {
            readBtn = btn;
            break;
        }
    }

    if (isCurrentlyReading) {
        // Stop reading
        AppState.speechSynthesis.cancel();
        isCurrentlyReading = false;
        currentItineraryUtterance = null;
        
        if (readBtn) {
            readBtn.textContent = '🔊 Read Aloud';
            readBtn.innerHTML = '🔊 Read Aloud';
        }
        
        announceToUser('Stopped reading itinerary');
        
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('toggle');
        }
        
    } else {
        // Start reading
        const itineraryContent = document.getElementById('itineraryContent');
        
        if (!itineraryContent || !itineraryContent.textContent.trim()) {
            announceToUser('No itinerary content to read. Please generate an itinerary first.');
            alert('Please generate your trip itinerary first using the AI Trip Planner!');
            return;
        }
        
        const itineraryText = itineraryContent.textContent;
        currentItineraryUtterance = new SpeechSynthesisUtterance(itineraryText);
        
        // Set speech properties
        currentItineraryUtterance.rate = 0.8;
        currentItineraryUtterance.pitch = 1;
        currentItineraryUtterance.volume = 1;
        
        // Set voice if available
        const voices = AppState.speechSynthesis.getVoices();
        const preferredVoice = voices.find(voice => 
            voice.lang.includes('en') && 
            (voice.name.includes('Natural') || voice.name.includes('Premium'))
        ) || voices.find(voice => voice.lang.includes('en'));
        
        if (preferredVoice) {
            currentItineraryUtterance.voice = preferredVoice;
        }
        
        // Event handlers
        currentItineraryUtterance.onstart = function() {
            isCurrentlyReading = true;
            if (readBtn) {
                readBtn.textContent = '⏹️ Stop Reading';
                readBtn.innerHTML = '⏹️ Stop Reading';
            }
            announceToUser('Started reading complete itinerary aloud');
        };
        
        currentItineraryUtterance.onend = function() {
            isCurrentlyReading = false;
            currentItineraryUtterance = null;
            if (readBtn) {
                readBtn.textContent = '🔊 Read Aloud';
                readBtn.innerHTML = '🔊 Read Aloud';
            }
            announceToUser('Finished reading itinerary');
        };
        
        currentItineraryUtterance.onerror = function(event) {
            isCurrentlyReading = false;
            currentItineraryUtterance = null;
            if (readBtn) {
                readBtn.textContent = '🔊 Read Aloud';
                readBtn.innerHTML = '🔊 Read Aloud';
            }
            console.error('Speech synthesis error:', event.error);
            announceToUser('Error reading itinerary. Please try again.');
        };
        
        // Start speaking
        AppState.speechSynthesis.speak(currentItineraryUtterance);
        
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('voice-start');
        }
    }
}


function speakDayPlan(dayIndex) {
    const dayPlan = document.querySelectorAll('.day-plan')[dayIndex];
    if (dayPlan) {
        const dayText = dayPlan.textContent;
        speak(dayText, {
            rate: 0.8,
            onstart: () => announceToUser(`Reading day ${dayIndex + 1} plan`),
            onend: () => announceToUser(`Finished reading day ${dayIndex + 1}`)
        });
    }
}

function useVoicePlanning() {
    if (!AppState.recognition) {
        announceToUser('Voice recognition not available in this browser');
        return;
    }
    
    announceToUser('Voice planning activated. Please tell me about your accessibility needs and travel preferences.');
    
    AppState.recognition.onresult = function(event) {
        const speechResult = event.results[0][0].transcript;
        processVoicePlanningInput(speechResult);
    };
    
    AppState.recognition.start();
}

function processVoicePlanningInput(input) {
    announceToUser(`I heard: ${input}. Processing your requirements...`);
    
    // Parse voice input and fill form
    const lowerInput = input.toLowerCase();
    
    // Check for mobility needs
    if (lowerInput.includes('wheelchair')) {
        const wheelchairCheck = document.getElementById('wheelchair-check');
        if (wheelchairCheck) wheelchairCheck.checked = true;
    }
    if (lowerInput.includes('walking aid') || lowerInput.includes('cane') || lowerInput.includes('walker')) {
        const walkingAidCheck = document.getElementById('walking-aid-check');
        if (walkingAidCheck) walkingAidCheck.checked = true;
    }
    
    // Check for sensory needs
    if (lowerInput.includes('blind') || lowerInput.includes('visually impaired')) {
        const blindCheck = document.getElementById('blind-check');
        if (blindCheck) blindCheck.checked = true;
    }
    if (lowerInput.includes('deaf') || lowerInput.includes('hearing impaired')) {
        const deafCheck = document.getElementById('deaf-check');
        if (deafCheck) deafCheck.checked = true;
    }
    
    // Check for duration
    const durationSelect = document.getElementById('duration');
    if (durationSelect) {
        if (lowerInput.includes('one day') || lowerInput.includes('single day')) {
            durationSelect.value = 'full-day';
        } else if (lowerInput.includes('two days') || lowerInput.includes('2 days')) {
            durationSelect.value = '2-days';
        } else if (lowerInput.includes('three days') || lowerInput.includes('3 days')) {
            durationSelect.value = '3-days';
        } else if (lowerInput.includes('week')) {
            durationSelect.value = 'week';
        }
    }
    
    announceToUser('Voice input processed. Please review the form and generate your itinerary.');
}

// Destination Filter Functions
function filterDestinations(filterType) {
    const cards = document.querySelectorAll('.destination-card');
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    // Update filter buttons
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
    });
    
    const activeBtn = document.querySelector(`[onclick="filterDestinations('${filterType}')"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
        activeBtn.setAttribute('aria-pressed', 'true');
    }
    
    // Filter cards
    let visibleCount = 0;
    cards.forEach(card => {
        const filters = card.getAttribute('data-filters');
        if (filterType === 'all' || (filters && filters.includes(filterType))) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    
    // Announce results
    const filterNames = {
        'all': 'all destinations',
        'wheelchair': 'wheelchair accessible destinations',
        'visual': 'destinations with visual impairment support',
        'hearing': 'destinations with hearing impairment support',
        'cognitive': 'destinations with cognitive support'
    };
    
    announceToUser(`Showing ${visibleCount} ${filterNames[filterType] || 'destinations'}`);
}

// Itinerary Management
function addToItinerary(destination) {
    if (!AppState.itinerary.find(item => item.name === destination)) {
        AppState.itinerary.push({
            name: destination,
            added: new Date().toISOString()
        });
        
        announceToUser(`${destination} added to your trip itinerary`);
        
        if (AppState.accessibilitySettings.soundEffects) {
            playAccessibilitySound('success');
        }
        
        // Update itinerary display if visible
        updateItineraryDisplay();
    } else {
        announceToUser(`${destination} is already in your itinerary`);
    }
}

function updateItineraryDisplay() {
    console.log('Current itinerary:', AppState.itinerary);
}

// Accessibility Details Function
function showAccessibilityDetails(location) {
    const details = {
        'netarhat': {
            wheelchairAccess: "Fully accessible with paved pathways and ramps",
            parking: "4 designated accessible parking spaces near main entrance",
            restrooms: "Accessible restrooms with grab bars and wide doors",
            pathways: "Concrete pathways with gentle slopes, handrails available",
            seating: "Multiple rest areas with accessible seating",
            assistance: "Staff trained in disability awareness available 9 AM - 6 PM"
        },
        'betla': {
            wheelchairAccess: "Modified safari vehicles with hydraulic wheelchair lifts",
            parking: "Accessible parking at visitor center and safari departure points",
            facilities: "Interpretation center fully wheelchair accessible",
            trails: "2 accessible nature trails with firm surfaces",
            assistance: "Wildlife guides trained in accessible tourism practices",
            equipment: "Wheelchair and mobility aid rental available"
        },
        'hundru': {
            wheelchairAccess: "Accessible viewing platform with safety barriers",
            pathways: "Paved pathway to viewing area with tactile guidance strips",
            safety: "Non-slip surfaces and emergency communication points",
            facilities: "Accessible facilities within 100 meters of viewing area",
            assistance: "Assistance available for transfers and navigation"
        },
        'deoghar': {
            wheelchairAccess: "Main temple has accessible entrance with ramp access",
            parking: "Designated accessible parking near temple entrance",
            facilities: "Accessible restrooms and facilities available",
            assistance: "Temple staff trained in accessibility assistance",
            spiritual: "Audio guides and spiritual commentary available",
            interpretation: "Cultural interpretation services for all disabilities"
        }
    };

    const locationDetails = details[location.toLowerCase()];
    if (locationDetails) {
        let detailsText = `ACCESSIBILITY DETAILS FOR ${location.toUpperCase()}\n\n`;
        
        Object.keys(locationDetails).forEach(key => {
            const keyFormatted = key.replace(/([A-Z])/g, ' $1').toUpperCase().replace(/^./, str => str.toUpperCase());
            detailsText += `${keyFormatted}: ${locationDetails[key]}\n\n`;
        });

        alert(detailsText);
        
        if (AppState.accessibilitySettings.screenReader) {
            speak(`Here are the detailed accessibility features for ${location}: ${Object.values(locationDetails).join('. ')}`);
        }
    } else {
        announceToUser("Detailed accessibility information not available for this location.");
    }
}

function showCulturalInfo(location) {
    const culturalInfo = {
        'deoghar': `
        DEOGHAR CULTURAL INFORMATION
        
        HISTORICAL SIGNIFICANCE:
        Deoghar, meaning "Abode of Gods", is one of the most sacred Jyotirlinga sites in India. 
        The Baidyanath Temple has been a pilgrimage destination for over 1,000 years.
        
        FESTIVALS & CELEBRATIONS:
        - Shravan Month: Millions of devotees visit during July-August
        - Shivaratri: Major celebration with special accessibility arrangements
        - Daily Aarti: Morning and evening prayers with audio enhancement
        
        ARCHITECTURAL FEATURES:
        - 22 temples within the complex, each with unique significance
        - Ancient stone carvings depicting Hindu mythology
        - Traditional Nagara style architecture
        
        ACCESSIBILITY ADAPTATIONS:
        - Audio guides explain religious significance and rituals
        - Sign language interpreters available during major festivals
        - Tactile maps showing temple layout
        - Cultural sensitivity training for all staff
        
        PILGRIMAGE TRADITIONS:
        - Sacred water offering ritual (accessible version available)
        - Pradakshina (circumambulation) with accessible pathways
        - Traditional music and chanting with enhanced audio systems
        `
    };

    const info = culturalInfo[location.toLowerCase()];
    if (info) {
        alert(info);
        if (AppState.accessibilitySettings.screenReader) {
            speak(info);
        }
    }
}

// Booking Functions
function bookGuide(destination) {
    announceToUser(`Opening booking form for accessible guide at ${destination}`);
    
    const bookingInfo = `
    ACCESSIBLE GUIDE BOOKING - ${destination.toUpperCase()}
    
    Our certified accessibility guides provide:
    • Wheelchair assistance and safe navigation
    • Detailed audio descriptions for visually impaired visitors
    • Sign language interpretation (ASL, ISL available)
    • Cognitive support with patient, clear guidance
    • Emergency assistance and safety protocols
    • Cultural and historical interpretation
    
    GUIDE SPECIALIZATIONS:
    • Mobility assistance specialists
    • Visual impairment support experts
    • Deaf and hard-of-hearing communication
    • Cognitive and learning disability support
    • Multi-language accessibility services
    
    All guides are certified in:
    ✓ First aid and CPR
    ✓ Disability awareness and etiquette
    ✓ Emergency evacuation procedures
    ✓ Cultural sensitivity
    ✓ Tourism site expertise
    
    BOOKING CONTACT:
    Phone: 1800-XXX-XXXX (Toll Free, TTY available)
    Email: guides@jharkhandaccessible.gov.in
    WhatsApp: +91-XXXXX-XXXXX
    
    Online booking available with 24-hour confirmation
    Emergency guide services available
    
    Say "book guide now" to continue with voice booking
    `;
    
    alert(bookingInfo);
}

function bookAccessibleSafari() {
    announceToUser('Opening accessible safari booking for Betla National Park');
    
    const safariInfo = `
    ACCESSIBLE SAFARI BOOKING - BETLA NATIONAL PARK
    
    VEHICLE SPECIFICATIONS:
    • Hydraulic wheelchair lifts (up to 300kg capacity)
    • Secure wheelchair docking systems with safety harnesses
    • Enhanced audio systems with directional speakers
    • Emergency communication equipment
    • Climate control for comfort
    • Accessible seating for companions
    
    SAFARI EXPERIENCE INCLUDES:
    • 3-hour guided tour through prime wildlife corridors
    • Professional wildlife guide with accessibility training
    • Audio wildlife identification system
    • Binoculars adapted for limited mobility users
    • Refreshments at accessible forest rest house
    • Professional wildlife photography assistance
    • Emergency medical kit and trained personnel
    
    WILDLIFE HIGHLIGHTS:
    • Bengal Tigers (audio tracking system available)
    • Asian Elephants (enhanced audio for trumpeting calls)
    • 180+ Bird Species (detailed audio bird guide)
    • Spotted Deer, Wild Boar, Langur Monkeys
    • Rare flora with tactile and audio descriptions
    
    ACCESSIBILITY FEATURES:
    • Pre-safari briefing with visual and audio materials
    • Route planning based on accessibility needs
    • Flexible timing for medical requirements
    • Sign language guide available (advance booking)
    • Braille wildlife guide booklets
    • Post-safari accessible facilities
    
    SAFETY PROTOCOLS:
    • Trained accessibility safety officer on each safari
    • Emergency evacuation procedures
    • Direct communication with forest medical center
    • Weather contingency plans
    
    BOOKING INFORMATION:
    Phone: 1800-XXX-XXXX
    Email: safari@betlaaccessible.gov.in
    Online: www.jharkhandaccessibletourism.gov.in/safari
    
    Advance booking required (minimum 48 hours)
    Group discounts available for 4+ accessibility travelers
    `;
    
    alert(safariInfo);
}

// Service Functions
function bookGuideService() {
    announceToUser('Opening comprehensive guide service booking');
    showServiceBookingModal('guide');
}

function rentEquipment() {
    announceToUser('Opening accessibility equipment rental service');
    
    const equipmentInfo = `
    ACCESSIBILITY EQUIPMENT RENTAL SERVICES
    
    MOBILITY EQUIPMENT:
    • Manual wheelchairs (standard and lightweight)
    • Electric wheelchairs (multiple battery options)
    • Mobility scooters (indoor/outdoor models)
    • Walking frames and rollators
    • Crutches and walking sticks
    • Transfer boards and sliding sheets
    
    VISUAL ASSISTANCE:
    • Magnifying devices (handheld and electronic)
    • Audio description devices
    • Talking compasses and GPS units
    • Braille writing equipment
    • Large button phones
    • Voice recording devices
    
    HEARING ASSISTANCE:
    • Personal amplification systems
    • Vibrating alarm clocks
    • Visual notification devices
    • TTY phones
    • Sign language interpretation tablets
    • Hearing loop systems (portable)
    
    COGNITIVE SUPPORT:
    • Simplified communication devices
    • Memory aid tools
    • Digital reminders and timers
    • Easy-to-read maps and guides
    • Picture communication boards
    
    RENTAL TERMS:
    • Daily, weekly, and monthly rates available
    • Delivery to accommodation or tourist sites
    • 24/7 technical support
    • Replacement service if equipment fails
    • Insurance options available
    • Sanitization guarantee
    
    BOOKING & DELIVERY:
    Phone: 1800-XXX-XXXX
    Email: equipment@jharkhandaccessible.gov.in
    Same-day delivery available in major tourist areas
    Emergency replacement within 2 hours
    `;
    
    alert(equipmentInfo);
}

function getMedicalInfo() {
    announceToUser('Displaying comprehensive medical support information');
    
    const medicalInfo = `
    ACCESSIBLE MEDICAL SUPPORT IN JHARKHAND
    
    EMERGENCY CONTACTS:
    • Medical Emergency: 108 (24/7 accessible ambulances)
    • Poison Control: 1066
    • Tourist Medical Helpline: 1363
    • Accessibility Medical Hotline: 1800-XXX-XXXX
    
    FULLY ACCESSIBLE HOSPITALS:
    • Ranchi Institute of Medical Sciences (RIMS)
      - Complete wheelchair accessibility
      - Sign language interpreters available
      - Braille medical forms
      - Accessible patient rooms and bathrooms
      
    • Tata Main Hospital, Jamshedpur
      - Comprehensive accessibility features
      - Specialized disability medicine department
      - Accessible emergency services
      - Rehabilitation facilities
      
    • Sadar Hospital, Deoghar
      - Basic accessibility features
      - Tourist medical services
      - Emergency accessibility equipment
    
    SPECIALIZED MEDICAL SERVICES:
    • Rehabilitation medicine specialists
    • Prosthetics and orthotics services
    • Mental health support (trained in disability issues)
    • Medication management for travelers
    • Equipment maintenance and repair
    
    24/7 PHARMACY SERVICES:
    • Prescription reading services for visually impaired
    • Home delivery for mobility-impaired visitors
    • Medication reminders and management
    • Emergency medication supplies
    • Multi-language prescription labels
    
    MEDICAL EQUIPMENT AVAILABLE:
    • Wheelchairs and mobility aids
    • Oxygen concentrators and CPAP machines
    • Blood pressure and diabetes monitoring
    • Emergency medical communication devices
    • Basic surgical and wound care supplies
    • Accessible medical examination equipment
    
    INSURANCE & BILLING:
    • International travel insurance accepted
    • Disability-specific insurance coordination
    • Medical tourism packages available
    • Cashless treatment options
    • Multi-language billing support
    
    MEDICAL ESCORT SERVICES:
    • Trained medical companions for serious conditions
    • Airport medical assistance
    • Inter-facility accessible transport
    • Medical interpretation services
    • Family support and coordination
    
    PREVENTIVE SERVICES:
    • Travel health consultations
    • Vaccination services (accessible locations)
    • Health screenings adapted for disabilities
    • Medication interaction checking
    • Travel safety planning for disabilities
    
    For medical emergencies, all major tourist locations have:
    ✓ Trained first aid staff with disability awareness
    ✓ Direct communication with accessible medical facilities
    ✓ Emergency accessibility equipment
    ✓ Evacuation procedures for all disability types
    
    TELEMEDICINE SERVICES:
    • Video consultations with specialists
    • Remote monitoring for chronic conditions
    • Prescription management
    • Follow-up care coordination
    `;
    
    alert(medicalInfo);
}

function showServiceBookingModal(serviceType) {
    announceToUser(`Service booking for ${serviceType} would open here in a real implementation`);
}

// Chat Widget Functions
function openChatWidget() {
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        chatWidget.style.display = 'flex';
        AppState.chatOpen = true;
        
        // Focus on input
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            setTimeout(() => chatInput.focus(), 100);
        }
        
        announceToUser('AI accessibility assistant opened. You can type or speak your questions.');
    }
}

function closeChatWidget() {
    const chatWidget = document.getElementById('chatWidget');
    if (chatWidget) {
        chatWidget.style.display = 'none';
        AppState.chatOpen = false;
        announceToUser('AI assistant closed');
    }
}

function sendChatMessage() {
    const input = document.getElementById('chatInput');
    const message = input.value.trim();
    
    if (message) {
        addChatMessage(message, 'user');
        input.value = '';
        processChatMessage(message);
    }
}

function startVoiceChat() {
    if (!AppState.recognition) {
        announceToUser('Voice input not supported in this browser');
        return;
    }
    
    const btn = document.getElementById('voiceChatBtn');
    btn.textContent = '🎙️';
    btn.disabled = true;
    
    AppState.recognition.onresult = function(event) {
        const message = event.results[0][0].transcript;
        document.getElementById('chatInput').value = message;
        btn.textContent = '🎤';
        btn.disabled = false;
        
        // Auto-send voice messages
        setTimeout(() => {
            sendChatMessage();
        }, 500);
    };
    
    AppState.recognition.onerror = function() {
        btn.textContent = '🎤';
        btn.disabled = false;
        announceToUser('Voice input error. Please try again.');
    };
    
    AppState.recognition.start();
    announceToUser('Listening for your voice message...');
}

function addChatMessage(message, sender) {
    const messagesDiv = document.getElementById('chatMessages');
    const messageDiv = document.createElement('div');
    messageDiv.className = sender + '-message';
    messageDiv.innerHTML = `<p>${message}</p>`;
    messagesDiv.appendChild(messageDiv);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function processChatMessage(message, isVoiceCommand = false) {
    // Add user message to chat if not from voice command
    if (!isVoiceCommand) {
        // Message already added in sendChatMessage
    }
    
    // Generate AI response
    const response = generateChatbotResponse(message);
    
    setTimeout(() => {
        addChatMessage(response, 'bot');
        if (AppState.accessibilitySettings.screenReader) {
            speak(response);
        }
    }, 1000);
}

function generateChatbotResponse(message) {
    const msg = message.toLowerCase();
    
    // Greeting responses
    if (msg.includes('hello') || msg.includes('hi') || msg.includes('namaste')) {
        return ChatbotResponses.greetings[Math.floor(Math.random() * ChatbotResponses.greetings.length)];
    }
    
    // Accessibility-specific responses
    if (msg.includes('wheelchair') || msg.includes('mobility')) {
        return ChatbotResponses.accessibility.wheelchair;
    }
    
    if (msg.includes('blind') || msg.includes('visual') || msg.includes('sight')) {
        return ChatbotResponses.accessibility.visual;
    }
    
    if (msg.includes('deaf') || msg.includes('hearing') || msg.includes('sign language')) {
        return ChatbotResponses.accessibility.hearing;
    }
    
    if (msg.includes('cognitive') || msg.includes('learning') || msg.includes('autism')) {
        return ChatbotResponses.accessibility.cognitive;
    }
    
    // Destination-specific responses
    if (msg.includes('netarhat')) {
        return ChatbotResponses.destinations.netarhat;
    }
    
    if (msg.includes('betla') || msg.includes('national park')) {
        return ChatbotResponses.destinations.betla;
    }
    
    if (msg.includes('hundru') || msg.includes('falls')) {
        return ChatbotResponses.destinations.hundru;
    }
    
    if (msg.includes('deoghar') || msg.includes('temple')) {
        return ChatbotResponses.destinations.deoghar;
    }
    
    // Service-specific responses
    if (msg.includes('transport') || msg.includes('vehicle') || msg.includes('car')) {
        return ChatbotResponses.services.transport;
    }
    
    if (msg.includes('hotel') || msg.includes('accommodation') || msg.includes('stay')) {
        return ChatbotResponses.services.accommodation;
    }
    
    if (msg.includes('guide') || msg.includes('assistant')) {
        return ChatbotResponses.services.guides;
    }
    
    if (msg.includes('equipment') || msg.includes('rental') || msg.includes('wheelchair rental')) {
        return ChatbotResponses.services.equipment;
    }
    
    // Emergency response
    if (msg.includes('emergency') || msg.includes('help') || msg.includes('urgent')) {
        return ChatbotResponses.emergency;
    }
    
    // Planning responses
    if (msg.includes('plan') || msg.includes('itinerary') || msg.includes('trip')) {
        return "I can help you create a personalized accessible itinerary! Please visit our AI Trip Planner section where you can specify your accessibility needs, interests, and travel duration. I'll generate a comprehensive plan tailored specifically for you. Would you like me to guide you to the planning section?";
    }
    
    // General travel info
    if (msg.includes('cost') || msg.includes('price') || msg.includes('budget')) {
        return "Accessibility services in Jharkhand are competitively priced. Budget travelers can expect ₹2,000-5,000 per day including accessible transport and accommodation. Premium accessible experiences range ₹10,000-20,000 per day. Many accessibility features are provided free of charge. Would you like specific pricing for any services?";
    }
    
    if (msg.includes('weather') || msg.includes('climate')) {
        return "Jharkhand has a pleasant climate year-round. Best accessible tourism season is October to March with comfortable temperatures (15-25°C). Monsoon season (June-September) offers lush landscapes but some outdoor accessibility features may be limited. Indoor accessible attractions and covered pathways are available year-round.";
    }
    
    if (msg.includes('book') || msg.includes('reservation')) {
        return "I can help you with booking information! For accessible accommodations, transport, guides, and equipment rental, please contact our booking team at 1800-XXX-XXXX or email booking@jharkhandaccessible.gov.in. Online booking is available for most services with 24-hour confirmation. Would you like specific booking assistance?";
    }
    
    // Default response for unrecognized queries
    return "Thank you for your question! I'm here to help with accessible tourism in Jharkhand. I can provide information about wheelchair-accessible destinations, audio guides, sign language services, accessible transportation, accommodation, equipment rental, and emergency support. Could you please be more specific about what you'd like to know? You can also use voice commands by clicking the microphone button.";
}

// Emergency Functions
function activateEmergencyMode() {
    announceToUser('Emergency mode activated. Showing emergency information.');
    
    const emergencyInfo = document.getElementById('emergencyInfo');
    if (emergencyInfo) {
        emergencyInfo.style.display = 'block';
    }
    
    // Alert with emergency info
    const emergencyDetails = `
    🚨 EMERGENCY ACCESSIBILITY SUPPORT ACTIVATED 🚨
    
    IMMEDIATE CONTACTS:
    📞 Medical Emergency: 108 (Accessible ambulance available)
    📞 Police Emergency: 100
    📞 Fire Emergency: 101
    📞 Tourist Helpline: 1363
    📞 Accessibility Emergency: 1800-XXX-XXXX
    
    LOCATION SERVICES:
    Your location is being shared with emergency services.
    Accessibility-trained personnel are being dispatched.
    
    MEDICAL INFORMATION:
    If this is a medical emergency and you have specific 
    accessibility needs, please inform the operator immediately:
    • Wheelchair user requiring accessible transport
    • Communication assistance needed
    • Medication or equipment requirements
    • Companion or caregiver information
    
    ACCESSIBILITY EMERGENCY FEATURES:
    ✓ TTY services available for deaf/hard of hearing
    ✓ Multi-language emergency support
    ✓ Visual emergency alerts activated
    ✓ Accessible evacuation procedures initiated
    
    Stay calm and help is on the way.
    Emergency services are trained in disability awareness.
    `;
    
    alert(emergencyDetails);
    
    // Speak emergency info if screen reader is active
    if (AppState.accessibilitySettings.screenReader) {
        speak("Emergency mode activated. Medical Emergency 108, Police 100, Tourist Helpline 1363. Accessibility trained emergency services are being contacted. Stay calm, help is on the way.");
    }
    
    // Play emergency sound if sound effects are enabled
    if (AppState.accessibilitySettings.soundEffects) {
        playAccessibilitySound('error');
    }
}

function closeEmergencyInfo() {
    const emergencyInfo = document.getElementById('emergencyInfo');
    if (emergencyInfo) {
        emergencyInfo.style.display = 'none';
    }
    announceToUser('Emergency information closed');
}

// Floating Action Button Functions
function toggleFabMenu() {
    const fabs = document.querySelectorAll('.fab:not(.main-fab)');
    const mainFab = document.getElementById('mainFab');
    
    AppState.fabMenuOpen = !AppState.fabMenuOpen;
    
    fabs.forEach(fab => {
        fab.style.display = AppState.fabMenuOpen ? 'block' : 'none';
    });
    
    if (mainFab) {
        mainFab.setAttribute('aria-expanded', AppState.fabMenuOpen);
        mainFab.textContent = AppState.fabMenuOpen ? '×' : '♿';
    }
    
    announceToUser(AppState.fabMenuOpen ? 'Accessibility menu opened' : 'Accessibility menu closed');
}

// Utility Functions
function showLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'flex';
    }
}

function hideLoadingOverlay() {
    const overlay = document.getElementById('loadingOverlay');
    if (overlay) {
        overlay.style.display = 'none';
    }
}

function closeAllModals() {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        modal.style.display = 'none';
    });
}

function announcePageLoad() {
    setTimeout(() => {
        if (AppState.accessibilitySettings.screenReader) {
            speak("Welcome to the fully accessible Jharkhand Tourism platform. This website is designed for all travelers including those with disabilities. You can navigate using keyboard shortcuts, voice commands, or traditional mouse and touch interactions. Press Alt+H for help with keyboard shortcuts.");
        } else {
            announceToUser("Welcome to Jharkhand Accessible Tourism Platform. Press Alt+H for keyboard shortcuts.");
        }
    }, 2000);
}

function startAutoReading() {
    if (AppState.accessibilitySettings.screenReader) {
        const mainContent = document.querySelector('.content-section.active');
        if (mainContent) {
            const textContent = mainContent.textContent.replace(/\s+/g, ' ').trim();
            speak(textContent.substring(0, 500) + '...');
        }
    }
}

function showQuickHelp() {
    const helpContent = `
    JHARKHAND ACCESSIBLE TOURISM - KEYBOARD SHORTCUTS & HELP
    
    NAVIGATION SHORTCUTS:
    Alt + H: Show this help
    Alt + C: Toggle high contrast mode
    Alt + V: Toggle voice control
    Alt + R: Toggle screen reader
    Alt + M: Jump to main content
    Alt + 1: Go to homepage
    Alt + 2: Go to destinations
    Alt + 3: Go to trip planner
    Alt + 4: Go to services
    
    KEYBOARD NAVIGATION:
    Tab: Move to next element
    Shift + Tab: Move to previous element
    Enter/Space: Activate buttons and links
    Escape: Close modals and dialogs
    Arrow Keys: Navigate within menus
    
    VOICE COMMANDS:
    Say "show destinations" - View accessible places
    Say "plan trip" - Open AI trip planner
    Say "emergency help" - Access emergency services
    Say "increase text size" - Make text larger
    Say "high contrast" - Toggle color mode
    Say "read aloud" - Start screen reader
    Say "netarhat" - Get info about Netarhat
    Say "betla" - Get info about Betla National Park
    
    ACCESSIBILITY FEATURES:
    🎨 High Contrast: Black and white mode for better visibility
    A+/A-: Increase or decrease text size (5 levels)
    🔊 Screen Reader: Automatic text-to-speech
    🎤 Voice Control: Navigate using voice commands
    👁️ Color Blind Mode: Color blind friendly palette
    🖱️ Large Cursor: Bigger cursor for easier tracking
    ⌨️ Keyboard Mode: Enhanced keyboard navigation
    🔔 Sound Effects: Audio feedback for actions
    
    EMERGENCY SUPPORT:
    🚨 Emergency button (top right): Immediate help
    Medical: 108 | Police: 100 | Tourist: 1363
    All emergency services have accessibility support
    
    CHAT ASSISTANT:
    💬 AI Assistant: Ask questions about accessibility
    🎤 Voice Chat: Speak to the AI assistant
    Available 24/7 for tourism and accessibility help
    
    MOBILE ACCESSIBILITY:
    All features work on mobile devices
    Touch gestures supported
    Voice commands optimized for mobile
    
    For additional help, contact:
    📧 support@jharkhandaccessible.gov.in
    📞 1800-XXX-XXXX (TTY available)
    `;
    
    alert(helpContent);
    
    if (AppState.accessibilitySettings.screenReader) {
        speak("Help information displayed. All keyboard shortcuts, voice commands, and accessibility features are listed. Contact support for additional assistance.");
    }
}

function initializeAccessibilityFeatures() {
    // Setup initial accessibility state
    applyFontSize();
    
    // Initialize with saved preferences
    const savedPrefs = localStorage.getItem('jharkhandAccessibilityPrefs');
    if (savedPrefs) {
        try {
            const prefs = JSON.parse(savedPrefs);
            AppState.accessibilitySettings = { ...AppState.accessibilitySettings, ...prefs };
            
            // Apply saved settings
            if (AppState.accessibilitySettings.highContrast) {
                document.body.classList.add('high-contrast');
                const btn = document.getElementById('contrast-btn');
                if (btn) {
                    btn.textContent = '🎨 Normal Colors';
                    btn.setAttribute('aria-pressed', 'true');
                }
            }
            
            if (AppState.accessibilitySettings.colorBlindMode) {
                document.body.classList.add('color-blind-mode');
            }
            
            if (AppState.accessibilitySettings.largeCursor) {
                document.body.classList.add('large-cursor');
            }
            
            if (AppState.accessibilitySettings.keyboardMode) {
                document.body.classList.add('keyboard-navigation');
            }
            
            // Update button states
            Object.keys(AppState.accessibilitySettings).forEach(setting => {
                const btnId = setting.replace(/([A-Z])/g, '-$1').toLowerCase() + '-btn';
                const btn = document.getElementById(btnId);
                if (btn && typeof AppState.accessibilitySettings[setting] === 'boolean') {
                    btn.setAttribute('aria-pressed', AppState.accessibilitySettings[setting]);
                }
            });
            
        } catch (error) {
            console.error('Error loading accessibility preferences:', error);
        }
    }
}

function saveUserPreferences() {
    try {
        localStorage.setItem('jharkhandAccessibilityPrefs', JSON.stringify(AppState.accessibilitySettings));
    } catch (error) {
        console.error('Error saving accessibility preferences:', error);
    }
}

function loadUserPreferences() {
    // This is called in initializeAccessibilityFeatures
    console.log('User preferences loaded');
}

function loadDestinationsData() {
    // Sample data loading - in a real app this would come from an API
    AppState.destinations = [
        { id: 'netarhat', name: 'Netarhat', type: 'hill-station', accessibility: ['wheelchair', 'visual', 'hearing'] },
        { id: 'betla', name: 'Betla National Park', type: 'wildlife', accessibility: ['wheelchair', 'visual', 'hearing'] },
        { id: 'hundru', name: 'Hundru Falls', type: 'waterfall', accessibility: ['wheelchair', 'visual'] },
        { id: 'deoghar', name: 'Deoghar', type: 'spiritual', accessibility: ['wheelchair', 'hearing', 'cognitive'] }
    ];
    
    console.log('Destinations data loaded:', AppState.destinations);
}

// Modal Functions
function showAddFeatureModal() {
    const modal = document.getElementById('addFeatureModal');
    if (modal) {
        modal.style.display = 'flex';
        
        // Focus on first input
        const firstInput = modal.querySelector('select, input');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
        
        announceToUser('Add accessibility feature modal opened');
    }
}

function closeAddFeatureModal() {
    const modal = document.getElementById('addFeatureModal');
    if (modal) {
        modal.style.display = 'none';
        
        // Reset form
        const form = modal.querySelector('form');
        if (form) form.reset();
        
        announceToUser('Add feature modal closed');
    }
}

function submitFeatureSuggestion() {
    const form = document.getElementById('addFeatureForm');
    const formData = new FormData(form);
    
    const destination = formData.get('destinationSelect');
    const feature = formData.get('featureDescription');
    
    if (!destination || !feature) {
        announceToUser('Please select a destination and describe the accessibility feature');
        return;
    }
    
    // In a real implementation, this would submit to a backend
    announceToUser(`Thank you! Your accessibility feature suggestion for ${destination} has been submitted for review. Our team will evaluate it and implement if feasible.`);
    
    closeAddFeatureModal();
    
    if (AppState.accessibilitySettings.soundEffects) {
        playAccessibilitySound('success');
    }
}

// Initialize everything when the script loads
console.log('Jharkhand Accessible Tourism Platform JavaScript loaded');

// Utility: remove all emojis from text nodes
function removeEmojisFromDocument() {
	const emojiRegex = /[\p{Emoji_Presentation}\p{Extended_Pictographic}]/gu;
	const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
	const toClean = [];
	while (walker.nextNode()) {
		const node = walker.currentNode;
		if (node.parentElement && node.parentElement.closest('.allow-emoji')) continue;
		toClean.push(node);
	}
	toClean.forEach(node => {
		node.nodeValue = node.nodeValue.replace(emojiRegex, '').replace(/\s{2,}/g, ' ').trim();
	});
}

// Call after DOM ready
document.addEventListener('DOMContentLoaded', () => {
	removeEmojisFromDocument();
});

// Stop reading itinerary explicitly
function stopItinerarySpeech() {
	if (AppState && AppState.speechSynthesis) {
		AppState.speechSynthesis.cancel();
	}
	isCurrentlyReading = false;
	currentItineraryUtterance = null;
}

// Ensure speakItinerary can toggle to stop
// ... existing code ...