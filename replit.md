# Overview

Rice Weevil Dance Party Predictor (Disco Dosa) is a whimsical web application that playfully predicts the "dance party potential" of rice based on weevil activity. The app combines Kerala cultural references with humor to create an entertaining user experience around rice storage and pest management. Users can upload rice images and receive humorous predictions about weevil dance performances, complete with animated visual effects and Kerala-themed cultural commentary.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML, CSS, and JavaScript without frameworks
- **Component-Based Structure**: Organized around a main `DiscoDosaApp` class that manages application state and user interactions
- **Responsive Design**: Uses Tailwind CSS utility classes for mobile-first responsive layouts
- **Animation System**: Custom CSS animations combined with Tailwind's animation utilities for visual effects

## UI/UX Design Patterns
- **Progressive Enhancement**: Core functionality works without JavaScript, enhanced with interactive features
- **Loading States**: Multi-step loading animation with Kerala-themed messages to enhance user engagement
- **Visual Feedback**: Particle effects, floating animations, and color-coded results provide immediate user feedback
- **Cultural Theming**: Heavy integration of Kerala cultural references (Onam, Kathakali, Thrissur) for local appeal

## State Management
- **Class-Based Architecture**: Central `DiscoDosaApp` class manages application state including selected rice types, prediction results, and UI states
- **Event-Driven Interactions**: DOM event listeners handle user interactions with form elements and buttons
- **Randomized Content**: Dynamically generated predictions using arrays of dance styles, party levels, and advice messages

## Styling Architecture
- **CSS Custom Properties**: Centralized color scheme and design tokens for consistent theming
- **Utility-First CSS**: Tailwind CSS for rapid UI development with custom component classes
- **Animation Framework**: Custom keyframe animations for particle effects, floating elements, and loading states
- **Responsive Grid System**: Flexbox and CSS Grid for layout management across different screen sizes

# External Dependencies

## CDN Libraries
- **Tailwind CSS**: Utility-first CSS framework loaded via CDN for styling and responsive design
- **Font Awesome**: Icon library for decorative elements and visual enhancement
- **Google Fonts (Poppins)**: Custom typography for improved visual appeal

## Browser APIs
- **File API**: For handling image uploads (though functionality is intentionally ignored for humor)
- **DOM Manipulation**: Native JavaScript for dynamic content updates and event handling
- **CSS Animations**: Browser-native animation support for visual effects

## Development Dependencies
- **No Build Process**: Pure HTML/CSS/JavaScript without compilation or bundling requirements
- **Static Hosting Ready**: Designed for deployment on static hosting platforms without server-side requirements