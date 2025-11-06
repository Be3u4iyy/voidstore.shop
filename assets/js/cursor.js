if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    class MagneticCursor {
        constructor() {
            this.cursor = document.querySelector('.cursor');
            this.position = { x: -100, y: -100 };
            this.target = { x: -100, y: -100 };
            this.scale = { current: 1, target: 1 };
            this.rotation = 0;
            this.isHovered = false;
            this.hoverElement = null;
            
            this.init();
        }

        init() {
            this.addEventListeners();
            this.animate();
        }

        addEventListeners() {
            document.addEventListener('mousemove', (e) => {
                this.target.x = e.clientX;
                this.target.y = e.clientY;
                
                if (this.isHovered && this.hoverElement) {
                    const rect = this.hoverElement.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    
                    const distX = e.clientX - centerX;
                    const distY = e.clientY - centerY;
                    
                    this.target.x = centerX + distX * VOID_CONFIG.cursor.magnetStrength;
                    this.target.y = centerY + distY * VOID_CONFIG.cursor.magnetStrength;
                    
                    this.rotation = Math.atan2(distY, distX) * (180 / Math.PI);
                }
            });

            document.querySelectorAll('[data-hover]').forEach(element => {
                const bounds = element.querySelector('[data-hover-bounds]');
                
                bounds.addEventListener('mouseenter', () => {
                    this.isHovered = true;
                    this.hoverElement = element;
                    this.scale.target = 2;
                });
                
                bounds.addEventListener('mouseleave', () => {
                    this.isHovered = false;
                    this.hoverElement = null;
                    this.scale.target = 1;
                    
                    gsap.to(element, {
                        x: 0,
                        y: 0,
                        duration: 0.5,
                        ease: "elastic.out(1, 0.3)"
                    });
                });

                bounds.addEventListener('mousemove', (e) => {
                    if (this.isHovered) {
                        const rect = element.getBoundingClientRect();
                        const centerX = rect.left + rect.width / 2;
                        const centerY = rect.top + rect.height / 2;
                        
                        const moveX = (e.clientX - centerX) * 0.2;
                        const moveY = (e.clientY - centerY) * 0.2;
                        
                        const isFast = element.classList.contains('magnetic-fast');
                        
                        gsap.to(element, {
                            x: moveX,
                            y: moveY,
                            duration: isFast ? 0.15 : 0.3,
                            ease: "power2.out"
                        });
                    }
                });
            });
        }

        animate() {
            this.position.x += (this.target.x - this.position.x) * VOID_CONFIG.cursor.smoothing;
            this.position.y += (this.target.y - this.position.y) * VOID_CONFIG.cursor.smoothing;
            
            this.scale.current += (this.scale.target - this.scale.current) * 0.1;
            
            const deltaX = this.target.x - this.position.x;
            const deltaY = this.target.y - this.position.y;
            const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY) * 0.04;
            const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
            
            if (!this.isHovered) {
                gsap.set(this.cursor, {
                    x: this.position.x,
                    y: this.position.y,
                    scaleX: this.scale.current + Math.min(distance, 1),
                    scaleY: this.scale.current - Math.min(distance * 0.3, 0.3),
                    rotation: angle
                });
            } else {
                gsap.set(this.cursor, {
                    x: this.position.x,
                    y: this.position.y,
                    scale: this.scale.current,
                    rotation: this.rotation
                });
            }
            
            requestAnimationFrame(() => this.animate());
        }
    }

    new MagneticCursor();
}