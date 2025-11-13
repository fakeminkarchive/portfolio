// ===== FOND INTERACTIF =====
// Effet de gradient qui suit la souris avec animation fluide

document.addEventListener('DOMContentLoaded', function() {
    // Créer l'élément de fond interactif
    const interactiveBg = document.createElement('div');
    interactiveBg.id = 'interactive-bg';
    document.body.appendChild(interactiveBg);
    
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = mouseX;
    let currentY = mouseY;
    
    // Suivre la position de la souris
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Animation fluide avec interpolation
    function animate() {
        // Interpolation pour un mouvement fluide
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;
        
        // Mettre à jour la position du gradient
        interactiveBg.style.background = `
            radial-gradient(circle at ${currentX}px ${currentY}px, 
                rgba(177, 156, 217, 0.2) 0%, 
                rgba(177, 156, 217, 0.1) 25%, 
                rgba(177, 156, 217, 0.05) 40%, 
                transparent 70%)
        `;
        
        requestAnimationFrame(animate);
    }
    
    // Démarrer l'animation
    animate();
    
    // Effet au chargement de la page
    setTimeout(() => {
        interactiveBg.style.opacity = '1';
    }, 100);
});

