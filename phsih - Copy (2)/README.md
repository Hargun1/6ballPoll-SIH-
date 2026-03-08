# PHSIH - Physically Disabled Support System

## Overview
PHSIH (Physically Disabled Support System) is a comprehensive accessibility solution designed to make the Jharkhand Tourism platform inclusive and accessible to all users, including those with physical disabilities.

## Features

### 🎨 Visual Accessibility
- **High Contrast Mode**: Increases color contrast for better visibility
- **Large Text Option**: Adjustable font sizes for better readability
- **Screen Reader Support**: ARIA labels and semantic HTML structure
- **Focus Indicators**: Clear visual indicators for keyboard navigation

### ⌨️ Motor Accessibility
- **Enhanced Keyboard Navigation**: Full keyboard support with visual indicators
- **Reduced Motion**: Disables animations for users sensitive to motion
- **Large Click Targets**: Ensures buttons and links are easily clickable
- **Voice Commands**: Text-to-speech functionality

### 👂 Audio Accessibility
- **Text-to-Speech**: Reads page content aloud
- **Voice Over**: Audio descriptions of content
- **Visual Notifications**: Alternative to audio alerts
- **Subtitles Support**: For multimedia content

### 🧠 Cognitive Accessibility
- **Simplified Navigation**: Clear, intuitive interface
- **Clear Instructions**: Step-by-step guidance
- **Progress Indicators**: Visual feedback for multi-step processes
- **Memory Aids**: Helpful reminders and tooltips

## Files

### `accessibility.js`
Main JavaScript file containing the AccessibilityManager class with all accessibility features:
- Accessibility panel creation and management
- Settings persistence using localStorage
- Keyboard shortcuts (Alt+A, Alt+S, Alt+R, Alt+H)
- Screen reader support
- Voice over functionality
- Help system

### `accessibility.css`
Comprehensive CSS file with accessibility styles:
- High contrast mode styles
- Large text mode styles
- Reduced motion styles
- Enhanced keyboard navigation styles
- Screen reader support styles
- Skip links styles
- Focus indicators
- Responsive accessibility styles

### `index.html`
Demo page showcasing all accessibility features:
- Hero section with accessibility overview
- Feature cards explaining different accessibility types
- Accessibility tools section
- Keyboard shortcuts reference
- Contact information for accessibility support

## Usage

### Integration
To integrate accessibility features into any page:

1. **Include CSS and JS files:**
```html
<link rel="stylesheet" href="./phsih - Copy (2)/accessibility.css">
<script src="./phsih - Copy (2)/accessibility.js"></script>
```

2. **Add themed class to body:**
```html
<body class="themed">
```

3. **Add skip links (optional):**
```html
<div class="skip-links">
    <a href="#main-content" class="skip-link">Skip to main content</a>
    <a href="#navigation" class="skip-link">Skip to navigation</a>
    <a href="#footer" class="skip-link">Skip to footer</a>
</div>
```

### Keyboard Shortcuts
- `Alt + A` - Toggle accessibility panel
- `Alt + S` - Skip to main content
- `Alt + R` - Read page content
- `Alt + H` - Show help
- `Tab` - Navigate through interactive elements
- `Enter` - Activate buttons and links
- `Escape` - Close modals and menus

### Accessibility Panel
The accessibility panel appears in the top-right corner and provides:
- Visual adjustments (high contrast, large text, reduced motion)
- Navigation enhancements (keyboard navigation, screen reader support)
- Audio features (voice over, text-to-speech)
- Quick actions (skip to content, help)

## Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## Standards Compliance
- WCAG 2.1 AA compliance
- Section 508 compliance
- ARIA 1.1 support
- Semantic HTML5 structure

## Testing
The accessibility features have been tested with:
- Screen readers (NVDA, JAWS, VoiceOver)
- Keyboard-only navigation
- High contrast mode
- Voice control software
- Mobile accessibility features

## Future Enhancements
- Braille display support
- Sign language video integration
- Advanced voice commands
- Gesture-based navigation
- AI-powered accessibility suggestions

## Support
For accessibility support or suggestions:
- Email: accessibility@jharkhandtourism.com
- Phone: +91-XXX-XXXX-XXX
- Help Guide: Available through accessibility panel

## License
This accessibility system is part of the Jharkhand Tourism platform and follows the same licensing terms.

---

**Note**: This system is designed to be inclusive and accessible to all users. If you encounter any accessibility issues, please report them through the provided contact channels.
