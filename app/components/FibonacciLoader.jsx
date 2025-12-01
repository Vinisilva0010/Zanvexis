"use client";

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function FibonacciLoader() {
  const mountRef = useRef(null);

  useEffect(() => {
    // --- CORREÇÃO DO ERRO ---
    // Criamos uma variável local para segurar a referência do elemento
    // Assim o React não reclama na hora de limpar
    const mountContainer = mountRef.current;

    // --- CONFIGURAÇÃO INICIAL ---
    const width = window.innerWidth;
    const height = window.innerHeight;
    
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x000000, 0.02);

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 30;

    // alpha: true permite fundo transparente
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    // Usamos a variável local aqui
    if (mountContainer) {
        mountContainer.appendChild(renderer.domElement);
    }

    // --- CRIAÇÃO DAS PARTÍCULAS (ALGORITMO FIBONACCI) ---
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 3000;

    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);
    
    const phi = Math.PI * (3 - Math.sqrt(5)); // Proporção Áurea

    for(let i = 0; i < particlesCount; i++) {
        const y = 1 - (i / (particlesCount - 1)) * 2;
        const radius = Math.sqrt(1 - y * y);
        const theta = phi * i;

        const x = Math.cos(theta) * radius;
        const z = Math.sin(theta) * radius;
        const scale = 12; // Tamanho da esfera

        posArray[i * 3] = x * scale;
        posArray[i * 3 + 1] = y * scale;
        posArray[i * 3 + 2] = z * scale;

        // Cores: Ciano -> Roxo
        const color1 = new THREE.Color(0x00ffff);
        const color2 = new THREE.Color(0xaa00ff);
        const mixedColor = color1.clone().lerp(color2, (y + 1) / 2);

        colorArray[i * 3] = mixedColor.r;
        colorArray[i * 3 + 1] = mixedColor.g;
        colorArray[i * 3 + 2] = mixedColor.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.15,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
        transparent: true,
        opacity: 0.9
    });

    const sphere = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(sphere);

    // --- ANIMAÇÃO ---
    let frameId;
    let time = 0;
    const originalPositions = particlesGeometry.attributes.position.array.slice();

    const animate = () => {
        frameId = requestAnimationFrame(animate);
        time += 0.008;

        sphere.rotation.y = time * 0.2;
        sphere.rotation.z = time * 0.1;

        const positions = particlesGeometry.attributes.position.array;
        for(let i = 0; i < particlesCount; i++) {
            const ix = originalPositions[i * 3];
            const iy = originalPositions[i * 3 + 1];
            const iz = originalPositions[i * 3 + 2];

            const wave = Math.sin(time * 2.5 + iy * 0.5) * 0.3 + 1;

            positions[i * 3] = ix * wave;
            positions[i * 3 + 1] = iy * wave;
            positions[i * 3 + 2] = iz * wave;
        }
        particlesGeometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
    };
    window.addEventListener('resize', handleResize);

    // --- LIMPEZA ---
    return () => {
        cancelAnimationFrame(frameId);
        window.removeEventListener('resize', handleResize);
        
        // CORREÇÃO AQUI: Usamos 'mountContainer' em vez de 'mountRef.current'
        if (mountContainer && renderer.domElement) {
            mountContainer.removeChild(renderer.domElement);
        }
        
        particlesGeometry.dispose();
        particlesMaterial.dispose();
        renderer.dispose();
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black flex items-center justify-center font-mono">
        {/* Canvas 3D */}
        <div ref={mountRef} className="absolute inset-0" />

        {/* Interface Sobreposta (UI) */}
        <div className="absolute z-10 text-cyan-400 text-center pointer-events-none">
            <h1 className="text-4xl font-bold tracking-[0.5em] mb-2 animate-pulse">ZANVEXIS</h1>
            <p className="text-sm opacity-70 tracking-widest">INITIALIZING zanvexis...</p>
            
            <div className="w-64 h-1 bg-gray-800 mt-8 mx-auto relative overflow-hidden rounded-full">
                <div className="absolute top-0 left-0 h-full bg-cyan-400 w-1/2 animate-[loading_2s_infinite]" 
                     style={{boxShadow: "0 0 10px #00ffff"}}></div>
            </div>
        </div>

        <style jsx>{`
            @keyframes loading {
                0% { left: -50%; }
                100% { left: 100%; }
            }
        `}</style>
    </div>
  );
}