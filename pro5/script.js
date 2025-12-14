document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('imageCanvas');
    const ctx = canvas.getContext('2d');
    
    // Image generation functions
    const imageGenerators = {
        title: () => generateGradientImage('Amrendra Bahubali' , '#667eea', '#764ba2'),
        subtitle: () => generateTextImage('Subtitle Clicked!', '#ffffff'),
        card: () => generateShapeImage('card'),
        bounce: () => generateBouncingBall(),
        pulse: () => generatePulsePattern(),
        float: () => generateFloatingShapes(),
        loading: () => generateProgressBar()
    };
    
    // Add click listeners to all clickable animations
    document.querySelectorAll('.clickable-animation').forEach(element => {
        element.addEventListener('click', function() {
            const animationType = this.dataset.animation;
            if (imageGenerators[animationType]) {
                imageGenerators[animationType]();
            }
        });
    });
    
    function generateGradientImage(text, color1, color2) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, color1);
        gradient.addColorStop(1, color2);
        
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = 'white';
        ctx.font = '20px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(text, canvas.width/2, canvas.height/2);
    }
    
    function generateTextImage(text, color) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = color;
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(text, canvas.width/2, canvas.height/2);
    }
    
    function generateShapeImage(type) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#96ceb4'];
        
        for (let i = 0; i < 5; i++) {
            ctx.fillStyle = colors[i % colors.length];
            const x = Math.random() * (canvas.width - 40) + 20;
            const y = Math.random() * (canvas.height - 40) + 20;
            const size = Math.random() * 30 + 10;
            
            ctx.fillRect(x, y, size, size);
        }
    }
    
    function generateBouncingBall() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        const gradient = ctx.createRadialGradient(150, 100, 0, 150, 100, 50);
        gradient.addColorStop(0, '#ff9a9e');
        gradient.addColorStop(1, '#fecfef');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(150, 100, 40, 0, 2 * Math.PI);
        ctx.fill();
        
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Bounce!', 150, 160);
    }
    
    function generatePulsePattern() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = 0; i < 5; i++) {
            ctx.strokeStyle = `rgba(255, 107, 107, ${0.8 - i * 0.15})`;
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.arc(150, 100, 20 + i * 15, 0, 2 * Math.PI);
            ctx.stroke();
        }
        
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath();
        ctx.arc(150, 100, 15, 0, 2 * Math.PI);
        ctx.fill();
    }
    
    function generateFloatingShapes() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Circle
        ctx.fillStyle = '#ff9a9e';
        ctx.beginPath();
        ctx.arc(75, 60, 25, 0, 2 * Math.PI);
        ctx.fill();
        
        // Square
        ctx.fillStyle = '#a8edea';
        ctx.fillRect(125, 35, 50, 50);
        
        // Triangle
        ctx.fillStyle = '#ffecd2';
        ctx.beginPath();
        ctx.moveTo(225, 85);
        ctx.lineTo(200, 35);
        ctx.lineTo(250, 35);
        ctx.closePath();
        ctx.fill();
        
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Floating Shapes', 150, 120);
    }
    
    function generateProgressBar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Background bar
        ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
        ctx.fillRect(50, 90, 200, 20);
        
        // Progress
        const gradient = ctx.createLinearGradient(50, 90, 250, 90);
        gradient.addColorStop(0, '#ff6b6b');
        gradient.addColorStop(0.33, '#4ecdc4');
        gradient.addColorStop(0.66, '#45b7d1');
        gradient.addColorStop(1, '#96ceb4');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(50, 90, 150, 20);
        
        ctx.fillStyle = '#333';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Loading Complete!', 150, 130);
    }
});