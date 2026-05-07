// Main App Entry Point
console.log('SuperPresell Initialized');

// Placeholder for future modules
const App = {
    version: '1.0.0',
    author: 'Manus'
};

// Global utilities
window.utils = {
    slugify: (text) => {
        return text.toString().toLowerCase()
            .replace(/\s+/g, '-')
            .replace(/[^\w\-]+/g, '')
            .replace(/\-\-+/g, '-')
            .replace(/^-+/, '')
            .replace(/-+$/, '');
    }
};
