// Circle data with icons and titles
const circleData = [
    { icon: '📊', title: 'تقنيات البيانات', subtitle: 'تحليل البيانات المتقدم' },
    { icon: '💡', title: 'شرارة التطور', subtitle: 'الابتكار المستمر الذاتي' },
    { icon: '🔒', title: 'كود الأمان', subtitle: 'حماية البيانات والخصوصية الرقمية' },
    { icon: '📋', title: 'الملف المحظور', subtitle: 'الحماية المتقدمة من التهديدات السيبرانية' },
    { icon: '🛡️', title: 'بروتوكول الاحتراس', subtitle: 'استراتيجيات الأمان المتقدمة' },
    { icon: '🤖', title: 'غزو الروبوت', subtitle: 'الذكاء الاصطناعي والأتمتة' },
    { icon: '🤝', title: 'صديق الذكاء', subtitle: 'التعاون بين الإنسان والآلة' }
];

// State management
let circles = [];
let currentDataIndex = 0;

// DOM elements
const pathContainer = document.getElementById('pathContainer');
const circlesWrapper = document.getElementById('circlesWrapper');
const pathSvg = document.getElementById('pathSvg');
const curvePath = document.getElementById('curvePath');
const addCircleBtn = document.getElementById('addCircle');
const removeCircleBtn = document.getElementById('removeCircle');
const resetCirclesBtn = document.getElementById('resetCircles');

// Initialize with default circles
function init() {
    // Add initial 7 circles
    for (let i = 0; i < Math.min(7, circleData.length); i++) {
        addCircle();
    }
}

// Calculate position for each circle in an arc pattern
function calculatePosition(index, total) {
    const containerWidth = pathContainer.offsetWidth;
    const containerHeight = pathContainer.offsetHeight;
    const padding = 80;
    
    // Equal vertical spacing between circles
    const verticalSpacing = 140;
    const y = padding + (index * verticalSpacing);
    
    // Calculate center position
    const centerX = containerWidth / 2;
    
    // Equal horizontal spacing for left and right positions
    const horizontalSpacing = 80; // Equal spacing between positions
    
    // Special case: if only 1 circle, center it
    if (total === 1) {
        return { x: centerX, y };
    }
    
    // First circle is always centered
    if (index === 0) {
        return { x: centerX, y };
    }
    
    // Last circle is always centered
    if (index === total - 1) {
        return { x: centerX, y };
    }
    
    // For middle circles, calculate the pattern
    // Pattern: 3 left, 1 center, 3 right, 1 center, repeat
    const adjustedIndex = index - 1; // Adjust for the first centered circle
    const patternLength = 8; // 3 left + 1 center + 3 right + 1 center
    const patternPosition = adjustedIndex % patternLength;
    
    let x;
    
    if (patternPosition >= 0 && patternPosition <= 2) {
        // First 3 circles go to the left with equal spacing
        // Position 0: -horizontalSpacing (closest to center)
        // Position 1: -horizontalSpacing * 2
        // Position 2: -horizontalSpacing * 3 (farthest from center)
        const leftOffset = (patternPosition + 1) * horizontalSpacing;
        x = centerX - leftOffset;
    } else if (patternPosition === 3) {
        // 4th circle is centered
        x = centerX;
    } else if (patternPosition >= 4 && patternPosition <= 6) {
        // Next 3 circles go to the right with equal spacing
        // Position 4: +horizontalSpacing (closest to center)
        // Position 5: +horizontalSpacing * 2
        // Position 6: +horizontalSpacing * 3 (farthest from center)
        const rightIndex = patternPosition - 4; // 0, 1, 2
        const rightOffset = (rightIndex + 1) * horizontalSpacing;
        x = centerX + rightOffset;
    } else if (patternPosition === 7) {
        // 8th circle is centered
        x = centerX;
    }
    
    return { x, y };
}

// Generate SVG path through all circles
function generatePath() {
    if (circles.length < 2) {
        curvePath.setAttribute('d', '');
        return;
    }
    
    const positions = circles.map((_, index) => 
        calculatePosition(index, circles.length)
    );
    
    // Create smooth curve through all points
    let pathD = `M ${positions[0].x} ${positions[0].y}`;
    
    for (let i = 1; i < positions.length; i++) {
        const prev = positions[i - 1];
        const curr = positions[i];
        
        // Calculate control points for smooth curve
        const cp1x = prev.x;
        const cp1y = prev.y + (curr.y - prev.y) / 3;
        const cp2x = curr.x;
        const cp2y = curr.y - (curr.y - prev.y) / 3;
        
        pathD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${curr.x} ${curr.y}`;
    }
    
    curvePath.setAttribute('d', pathD);
}

// Update all circle positions
function updatePositions() {
    circles.forEach((circle, index) => {
        const pos = calculatePosition(index, circles.length);
        circle.element.style.left = `${pos.x}px`;
        circle.element.style.top = `${pos.y}px`;
        circle.element.style.transform = 'translate(-50%, -50%)';
        
        // Update step number
        const stepNumber = circle.element.querySelector('.step-number');
        if (stepNumber) {
            stepNumber.textContent = index + 1;
        }
    });
    
    generatePath();
    updateContainerHeight();
}

// Update container height based on content
function updateContainerHeight() {
    if (circles.length > 0) {
        const lastPos = calculatePosition(circles.length - 1, circles.length);
        const minHeight = lastPos.y + 150; // Increased bottom padding
        pathContainer.style.minHeight = `${Math.max(800, minHeight)}px`;
    }
}

// Add a new circle
function addCircle() {
    const data = circleData[currentDataIndex % circleData.length];
    currentDataIndex++;
    
    const circleElement = document.createElement('div');
    circleElement.className = 'circle-item';
    
    circleElement.innerHTML = `
        <div class="circle-content">
            <div class="play-button">▶</div>
            <div class="step-number">${circles.length + 1}</div>
            <div class="circle-icon">${data.icon}</div>
            <div class="circle-title">${data.title}</div>
            <div class="circle-subtitle">${data.subtitle}</div>
            <button class="delete-btn" onclick="deleteCircle(${circles.length})">×</button>
        </div>
    `;
    
    circlesWrapper.appendChild(circleElement);
    
    circles.push({
        element: circleElement,
        data: data
    });
    
    updatePositions();
}

// Remove the last circle
function removeLastCircle() {
    if (circles.length === 0) return;
    
    const lastCircle = circles.pop();
    lastCircle.element.style.animation = 'fadeOut 0.3s ease-out';
    
    setTimeout(() => {
        lastCircle.element.remove();
        updatePositions();
    }, 300);
}

// Delete a specific circle
function deleteCircle(index) {
    if (index < 0 || index >= circles.length) return;
    
    const circle = circles[index];
    circle.element.style.animation = 'fadeOut 0.3s ease-out';
    
    setTimeout(() => {
        circle.element.remove();
        circles.splice(index, 1);
        updatePositions();
    }, 300);
}

// Reset to initial state
function resetCircles() {
    circles.forEach(circle => circle.element.remove());
    circles = [];
    currentDataIndex = 0;
    init();
}

// Add fadeOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
    }
`;
document.head.appendChild(style);

// Event listeners
addCircleBtn.addEventListener('click', addCircle);
removeCircleBtn.addEventListener('click', removeLastCircle);
resetCirclesBtn.addEventListener('click', resetCircles);

// Handle window resize
let resizeTimeout;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
        updatePositions();
    }, 250);
});

// Make deleteCircle globally accessible
window.deleteCircle = deleteCircle;

// Initialize the application
init();
