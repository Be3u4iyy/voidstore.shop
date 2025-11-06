const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ 
    alpha: true, 
    antialias: window.devicePixelRatio < 2
});

const container = document.getElementById('canvas-3d');
if (container) {
    const width = container.offsetWidth;
    const height = container.offsetHeight;
    
    renderer.setSize(width, height);
    
    if (window.innerWidth <= 768) {
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    } else {
        renderer.setPixelRatio(window.devicePixelRatio);
    }
    
    container.appendChild(renderer.domElement);
    
    const size1 = window.innerWidth <= 768 ? 2.5 : 3.5;
    const size2 = window.innerWidth <= 768 ? 1.5 : 2;
    
    const geometry1 = new THREE.BoxGeometry(size1, size1, size1);
    const edges1 = new THREE.EdgesGeometry(geometry1);
    const material1 = new THREE.LineBasicMaterial({ color: 0xffffff });
    const cube1 = new THREE.LineSegments(edges1, material1);
    scene.add(cube1);
    
    const geometry2 = new THREE.BoxGeometry(size2, size2, size2);
    const edges2 = new THREE.EdgesGeometry(geometry2);
    const material2 = new THREE.LineBasicMaterial({ color: 0x666666 });
    const cube2 = new THREE.LineSegments(edges2, material2);
    scene.add(cube2);
    
    camera.position.z = window.innerWidth <= 768 ? 6 : VOID_CONFIG.scene3d.cameraDistance;
    
    function animate() {
        requestAnimationFrame(animate);
        
        cube1.rotation.x += VOID_CONFIG.scene3d.rotationSpeed.outer.x;
        cube1.rotation.y += VOID_CONFIG.scene3d.rotationSpeed.outer.y;
        
        cube2.rotation.x += VOID_CONFIG.scene3d.rotationSpeed.inner.x;
        cube2.rotation.y += VOID_CONFIG.scene3d.rotationSpeed.inner.y;
        
        renderer.render(scene, camera);
    }
    
    animate();
    
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            const width = container.offsetWidth;
            const height = container.offsetHeight;
            renderer.setSize(width, height);
            camera.aspect = width / height;
            camera.updateProjectionMatrix();
            
            if (window.innerWidth <= 768) {
                renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
                camera.position.z = 6;
            } else {
                renderer.setPixelRatio(window.devicePixelRatio);
                camera.position.z = VOID_CONFIG.scene3d.cameraDistance;
            }
        }, 100);
    });
}