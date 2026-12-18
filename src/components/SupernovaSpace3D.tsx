import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const SupernovaSpace3D: React.FC = React.memo(() => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene setup with deep space fog
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x020308, 0.012);

    const camera = new THREE.PerspectiveCamera(
      65,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    );
    camera.position.set(0, 0, 18);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x111827, 1.5);
    scene.add(ambientLight);

    const sunLight = new THREE.PointLight(0xffedd5, 5, 100);
    sunLight.position.set(10, 15, 10);
    scene.add(sunLight);

    const blueNebulaLight = new THREE.PointLight(0x22d3ee, 4, 80);
    blueNebulaLight.position.set(-15, -10, -20);
    scene.add(blueNebulaLight);

    // Generate offscreen HTML5 Canvas radial circular glow sprite texture for realistic soft stars
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
      gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.9)');
      gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 128, 128);
    }
    const starTexture = new THREE.CanvasTexture(canvas);

    // 1. High-Density Starfield (8,000+ varied-temperature stars with custom vertex colors & soft glow sprites)
    const starCount = 8500;
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(starCount * 3);
    const starCols = new Float32Array(starCount * 3);

    const colorOptions = [
      new THREE.Color(0xffffff), // Pure white
      new THREE.Color(0x8be9fd), // Electric cyan
      new THREE.Color(0xc084fc), // Nebula purple
      new THREE.Color(0xfdba74), // Warm amber giant
      new THREE.Color(0x60a5fa), // Cool blue star
    ];

    for (let i = 0; i < starCount * 3; i += 3) {
      starPos[i] = (Math.random() - 0.5) * 400;
      starPos[i + 1] = (Math.random() - 0.5) * 400;
      starPos[i + 2] = (Math.random() - 0.5) * 500 - 50;

      const chosenColor = colorOptions[Math.floor(Math.random() * colorOptions.length)];
      starCols[i] = chosenColor.r;
      starCols[i + 1] = chosenColor.g;
      starCols[i + 2] = chosenColor.b;
    }

    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute('color', new THREE.BufferAttribute(starCols, 3));

    const starMat = new THREE.PointsMaterial({
      size: 0.55,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      map: starTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    // 2. 4K Deep-Space Spiral Galaxy & Volumetric Nebula Clouds
    const galaxyGroup = new THREE.Group();
    galaxyGroup.position.set(0, -5, -80);
    scene.add(galaxyGroup);

    const galaxyParticleCount = 12000;
    const galaxyGeo = new THREE.BufferGeometry();
    const galaxyPos = new Float32Array(galaxyParticleCount * 3);
    const galaxyCols = new Float32Array(galaxyParticleCount * 3);

    for (let i = 0; i < galaxyParticleCount; i++) {
      const radius = Math.random() * 60;
      const spinAngle = radius * 0.3;
      const branchAngle = ((i % 3) * Math.PI * 2) / 3;

      const currentAngle = branchAngle + spinAngle;

      const randomX = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 8;
      const randomY = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 8;
      const randomZ = Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 8;

      galaxyPos[i * 3] = Math.cos(currentAngle) * radius + randomX;
      galaxyPos[i * 3 + 1] = randomY;
      galaxyPos[i * 3 + 2] = Math.sin(currentAngle) * radius + randomZ;

      const mixFactor = radius / 60;
      const innerColor = new THREE.Color(0xfdba74); // Golden core
      const outerColor = new THREE.Color(0x22d3ee); // Cyan arms
      innerColor.lerp(outerColor, mixFactor);

      galaxyCols[i * 3] = innerColor.r;
      galaxyCols[i * 3 + 1] = innerColor.g;
      galaxyCols[i * 3 + 2] = innerColor.b;
    }

    galaxyGeo.setAttribute('position', new THREE.BufferAttribute(galaxyPos, 3));
    galaxyGeo.setAttribute('color', new THREE.BufferAttribute(galaxyCols, 3));

    const galaxyMat = new THREE.PointsMaterial({
      size: 0.75,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      map: starTexture,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const spiralGalaxy = new THREE.Points(galaxyGeo, galaxyMat);
    galaxyGroup.add(spiralGalaxy);

    // 3. Glowing Gravitational Black Hole & Accretion Disk (Custom GLSL Shader)
    const blackHoleGroup = new THREE.Group();
    scene.add(blackHoleGroup);

    const eventHorizonGeo = new THREE.SphereGeometry(2.4, 64, 64);
    const eventHorizonMat = new THREE.MeshBasicMaterial({ color: 0x000000 });
    const eventHorizon = new THREE.Mesh(eventHorizonGeo, eventHorizonMat);
    blackHoleGroup.add(eventHorizon);

    const diskVertexShader = `
      varying vec2 vUv;
      varying vec3 vPosition;
      void main() {
        vUv = uv;
        vPosition = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const diskFragmentShader = `
      uniform float uTime;
      varying vec2 vUv;
      varying vec3 vPosition;

      void main() {
        vec2 center = vec2(0.5, 0.5);
        vec2 uv = vUv - center;
        float dist = length(uv) * 2.5;

        if (dist < 0.65) {
          discard;
        }

        float angle = atan(uv.y, uv.x);
        float swirl = angle * 5.0 - uTime * 3.5 + dist * 7.0;
        float noiseVal = sin(swirl) * cos(dist * 9.0 - uTime * 2.5);

        float intensity = smoothstep(2.4, 0.65, dist) * smoothstep(0.55, 0.85, dist);
        intensity *= (0.75 + 0.5 * noiseVal);

        vec3 warmGold = vec3(1.0, 0.82, 0.35);
        vec3 brilliantWhite = vec3(1.0, 1.0, 1.0);
        vec3 electricCyan = vec3(0.13, 0.83, 0.93);

        vec3 color = mix(warmGold, brilliantWhite, clamp(noiseVal + 0.5, 0.0, 1.0));
        color = mix(color, electricCyan, smoothstep(0.65, 2.2, dist));

        float alpha = intensity * (1.0 - smoothstep(1.9, 2.4, dist));
        gl_FragColor = vec4(color * intensity * 3.5, alpha);
      }
    `;

    const diskGeo = new THREE.RingGeometry(1.6, 8.0, 128);
    const diskMat = new THREE.ShaderMaterial({
      vertexShader: diskVertexShader,
      fragmentShader: diskFragmentShader,
      uniforms: {
        uTime: { value: 0 },
      },
      side: THREE.DoubleSide,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const accretionDisk = new THREE.Mesh(diskGeo, diskMat);
    accretionDisk.rotation.x = Math.PI / 2.3;
    blackHoleGroup.add(accretionDisk);

    const photonRingGeo = new THREE.RingGeometry(2.5, 2.9, 64);
    const photonRingMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const photonRing = new THREE.Mesh(photonRingGeo, photonRingMat);
    photonRing.rotation.x = Math.PI / 2.3;
    blackHoleGroup.add(photonRing);

    // 4. Realistic Illuminated Planets (Orbiting Black Hole / Space)
    const planetGroup = new THREE.Group();
    scene.add(planetGroup);

    // Planet 1: Gas Giant with rings
    const planetGeo = new THREE.SphereGeometry(2.5, 64, 64);
    const planetMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      roughness: 0.4,
      metalness: 0.3,
      emissive: 0x0c4a6e,
      emissiveIntensity: 0.3,
    });
    const planet1 = new THREE.Mesh(planetGeo, planetMat);
    planet1.position.set(22, 8, -40);
    planetGroup.add(planet1);

    const ringGeo = new THREE.RingGeometry(3.5, 5.8, 64);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
      roughness: 0.5,
    });
    const planetRing = new THREE.Mesh(ringGeo, ringMat);
    planetRing.rotation.x = Math.PI / 2.5;
    planet1.add(planetRing);

    // Planet 2: Volcanic Terrestrial World
    const planet2Geo = new THREE.SphereGeometry(1.4, 64, 64);
    const planet2Mat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      roughness: 0.6,
      metalness: 0.2,
      emissive: 0xc2410c,
      emissiveIntensity: 0.4,
    });
    const planet2 = new THREE.Mesh(planet2Geo, planet2Mat);
    planet2.position.set(-25, -12, -60);
    planetGroup.add(planet2);

    // Scroll-driven camera animation variables
    let targetZ = 18;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, scrollY / maxScroll));

      if (progress < 0.28) {
        // Stage 1: Hero Black Hole (Z: 18 -> 10)
        targetZ = 18 - progress * 28;
      } else if (progress < 0.55) {
        // Stage 2: Zoom towards Nebula & Planet (Z: 10 -> -15)
        targetZ = 10 - (progress - 0.28) * 90;
      } else if (progress < 0.8) {
        // Stage 3: Deep Space Galaxy Fly-through (Z: -15 -> -45)
        targetZ = -15 - (progress - 0.55) * 120;
      } else {
        // Stage 4: Outer Cosmos & Spiral Core (Z: -45 -> -75)
        targetZ = -45 - (progress - 0.8) * 120;
      }

      targetRotationY = progress * Math.PI * 1.5;
      targetRotationX = Math.sin(progress * Math.PI) * 0.3;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      const elapsedTime = clock.getElapsedTime();

      diskMat.uniforms.uTime.value = elapsedTime;

      // Smooth camera interpolation
      camera.position.z += (targetZ - camera.position.z) * 0.05;
      camera.position.x = Math.sin(targetRotationY * 0.4) * 4;
      camera.position.y = Math.cos(targetRotationY * 0.3) * 3 + targetRotationX * 5;
      camera.lookAt(0, 0, targetZ - 20);

      // Rotate celestial objects continuously at silky-smooth 60fps
      accretionDisk.rotation.z = elapsedTime * 0.12;
      photonRing.rotation.z = -elapsedTime * 0.18;
      spiralGalaxy.rotation.y = elapsedTime * 0.03;
      planet1.rotation.y = elapsedTime * 0.1;
      planet2.rotation.y = elapsedTime * 0.15;
      starField.rotation.y = elapsedTime * 0.002;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      starTexture.dispose();
      starGeo.dispose();
      starMat.dispose();
      galaxyGeo.dispose();
      galaxyMat.dispose();
      eventHorizonGeo.dispose();
      eventHorizonMat.dispose();
      diskGeo.dispose();
      diskMat.dispose();
      photonRingGeo.dispose();
      photonRingMat.dispose();
      planetGeo.dispose();
      planetMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      planet2Geo.dispose();
      planet2Mat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        zIndex: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
      }}
    />
  );
});

export default SupernovaSpace3D;
