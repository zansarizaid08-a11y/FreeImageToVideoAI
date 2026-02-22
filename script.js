// AI Video Tools Directory - Vanilla JavaScript

document.addEventListener('DOMContentLoaded', () => {
    console.log('AI Video Tools Directory Loaded');

    // Adsterra Popunder Logic (Simulated for this demo)
    // In a real scenario, the script tag in HTML handles this.
    
    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Card hover effect enhancement (optional)
    const cards = document.querySelectorAll('.tool-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Logic for hover if needed
        });
    });
});

// Function to handle Adsterra Popunder (Placeholder)
function initPopunder() {
    // This would be replaced by actual Adsterra script logic
}
