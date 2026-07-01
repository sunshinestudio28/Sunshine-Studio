import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeCanvasProps {
  scrollProgress: number; // 0 to 1 representing scroll state
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({ scrollProgress }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<number>(0);

  // Sync scrollProgress to ref for 60 FPS requestAnimationFrame loop read
  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    if (!containerRef.current) return;

    // 1. Scene Setup
    const scene = new THREE.Scene();
    
    // 2. Camera Setup
    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 8;

    // 3. Renderer Setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.0;
    containerRef.current.appendChild(renderer.domElement);

    // 4. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);
    scene.add(ambientLight);

    const dirLight1 = new THREE.DirectionalLight(0xfff5e6, 2.0); // Warm key light
    dirLight1.position.set(5, 5, 5);
    scene.add(dirLight1);

    const dirLight2 = new THREE.DirectionalLight(0x3366ff, 1.2); // Cool fill light
    dirLight2.position.set(-5, -3, 2);
    scene.add(dirLight2);

    // Mouse reactive light (glowing gold)
    const mouseLight = new THREE.PointLight(0xffaa22, 6.0, 15);
    mouseLight.position.set(0, 0, 2);
    scene.add(mouseLight);

    // 5. Creating central "Liquid Glass Orb"
    const orbGeometry = new THREE.IcosahedronGeometry(2.5, 64);
    
    // Luxury MeshPhysicalMaterial for refraction/transmission
    const orbMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfbf7f0, // Cream
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.9, // Semi-transparent glass
      ior: 1.6, // Refractive Index
      thickness: 1.5,
      specularIntensity: 1.0,
      specularColor: new THREE.Color(0xffd700), // Gold highlight
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      side: THREE.DoubleSide,
      transparent: true,
    });

    const centralOrb = new THREE.Mesh(orbGeometry, orbMaterial);
    scene.add(centralOrb);

    // 6. Spawn Satellite Glass Orbs (parallax / landscape depth)
    const satellitesCount = 6;
    const satellites: THREE.Mesh[] = [];
    const satelliteSpeeds: number[] = [];
    const satelliteRadii: number[] = [];
    const satelliteAngles: number[] = [];

    const satMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xffeab3,
      roughness: 0.15,
      metalness: 0.05,
      transmission: 0.85,
      ior: 1.45,
      thickness: 0.8,
      transparent: true,
    });

    for (let i = 0; i < satellitesCount; i++) {
      const radius = Math.random() * 0.4 + 0.2;
      const satGeo = new THREE.SphereGeometry(radius, 32, 32);
      const satMesh = new THREE.Mesh(satGeo, satMaterial);
      
      // Initial positioning around the main orb
      const angle = (i / satellitesCount) * Math.PI * 2 + Math.random() * 0.5;
      const dist = Math.random() * 3 + 4.5;
      satMesh.position.set(
        Math.cos(angle) * dist,
        (Math.random() - 0.5) * 4,
        Math.sin(angle) * dist - 2
      );
      
      scene.add(satMesh);
      satellites.push(satMesh);
      satelliteSpeeds.push(Math.random() * 0.005 + 0.002);
      satelliteRadii.push(dist);
      satelliteAngles.push(angle);
    }

    // 7. Floating Particles (Gold Dust / Stars)
    const particleCount = 280;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      // Space coordinate distribution
      particlePositions[i] = (Math.random() - 0.5) * 20;     // X
      particlePositions[i + 1] = (Math.random() - 0.5) * 15; // Y
      particlePositions[i + 2] = (Math.random() - 0.5) * 15; // Z

      // Warm colors (gold, orange, white-cream)
      const r = 0.85 + Math.random() * 0.15;
      const g = 0.70 + Math.random() * 0.20;
      const b = 0.40 + Math.random() * 0.30;
      
      particleColors[i] = r;
      particleColors[i + 1] = g;
      particleColors[i + 2] = b;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    // Simple circle sprite shader for round points
    const pMaterial = new THREE.PointsMaterial({
      size: 0.12,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, pMaterial);
    scene.add(particles);

    // 8. Interactive Mouse Movement Handling
    let mouseX = 0;
    let mouseY = 0;
    let targetMouseX = 0;
    let targetMouseY = 0;

    const onMouseMove = (event: MouseEvent) => {
      // Normalized coordinates -1 to +1
      targetMouseX = (event.clientX / window.innerWidth) * 2 - 1;
      targetMouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', onMouseMove);

    // 9. Resize Handling
    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', onResize);

    // 10. Frame Tick Animation Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      
      const time = clock.getElapsedTime();
      const scrollVal = scrollRef.current;

      // Smooth mouse coordinate lerping
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      // Update Mouse PointLight
      mouseLight.position.x = mouseX * 6;
      mouseLight.position.y = mouseY * 4;
      mouseLight.position.z = 2.5 + Math.sin(time) * 0.5;

      // Liquid Orb rotation & morph effect representation
      centralOrb.rotation.y = time * 0.15 + mouseX * 0.25;
      centralOrb.rotation.x = time * 0.1 + mouseY * 0.2;
      
      // Breathing / pulse effect on main glass orb size
      const scaleBase = 1.0 + Math.sin(time * 0.8) * 0.04;
      centralOrb.scale.set(scaleBase, scaleBase, scaleBase);

      // Rotate particles subtly
      particles.rotation.y = time * 0.02;
      particles.rotation.x = time * 0.01;

      // Rotate Satellites orbiting the core
      for (let i = 0; i < satellitesCount; i++) {
        satelliteAngles[i] += satelliteSpeeds[i];
        const angle = satelliteAngles[i];
        const radius = satelliteRadii[i];
        
        satellites[i].position.x = Math.cos(angle) * radius;
        satellites[i].position.z = Math.sin(angle) * radius;
        satellites[i].position.y += Math.sin(time + i) * 0.003; // drifting bobbing effect
        
        // Satellite spin
        satellites[i].rotation.y += 0.01;
      }

      // 11. Immersive Scroll Reaction (Move camera through digital universe)
      // When scrolling, the camera moves closer, zooms in, and rotates around
      // to focus on other coordinates.
      
      // Camera Z moves inward as we scroll
      // Camera moves horizontally slightly to align with layouts
      const targetCamZ = 8.0 - scrollVal * 4.5;
      const targetCamX = mouseX * 1.5 + Math.sin(scrollVal * Math.PI) * 1.8;
      const targetCamY = mouseY * 1.0 - scrollVal * 3.0;

      camera.position.z += (targetCamZ - camera.position.z) * 0.06;
      camera.position.x += (targetCamX - camera.position.x) * 0.06;
      camera.position.y += (targetCamY - camera.position.y) * 0.06;

      // Make the camera slightly look at the central orb with inertia
      camera.lookAt(new THREE.Vector3(0, -scrollVal * 1.5, 0));

      renderer.render(scene, camera);
    };

    animate();

    // 12. Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      // Dispose materials/geometries
      orbGeometry.dispose();
      orbMaterial.dispose();
      satMaterial.dispose();
      pMaterial.dispose();
      particleGeo.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden"
      style={{ background: 'transparent' }}
    />
  );
};
