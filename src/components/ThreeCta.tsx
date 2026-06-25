"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeCta() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Dimensions
    let width = container.clientWidth;
    let height = container.clientHeight;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambientLight);

    const light1 = new THREE.PointLight(0xffffff, 2);
    light1.position.set(5, 5, 5);
    scene.add(light1);

    const light2 = new THREE.PointLight(0xffe29c, 1.5);
    light2.position.set(-5, 2, 5);
    scene.add(light2);

    // Lady Justice gold group
    const justiceGroup = new THREE.Group();

    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 1.0,
      roughness: 0.25,
      transparent: true,
      opacity: 0.8,
    });

    // Torso
    const torsoGeo = new THREE.CylinderGeometry(0.5, 0.7, 2, 32);
    const torso = new THREE.Mesh(torsoGeo, goldMaterial);
    justiceGroup.add(torso);

    // Head
    const headGeo = new THREE.SphereGeometry(0.4, 32, 32);
    const head = new THREE.Mesh(headGeo, goldMaterial);
    head.position.y = 1.4;
    justiceGroup.add(head);

    // Blindfold
    const blindfoldGeo = new THREE.TorusGeometry(0.41, 0.05, 16, 100);
    const blindfoldMaterial = goldMaterial.clone();
    blindfoldMaterial.color.setHex(0xaa8a2e);
    const blindfold = new THREE.Mesh(blindfoldGeo, blindfoldMaterial);
    blindfold.position.y = 1.45;
    blindfold.rotation.x = Math.PI / 2;
    justiceGroup.add(blindfold);

    // Arms
    const armGeo = new THREE.CylinderGeometry(0.05, 0.05, 3, 16);
    const arms = new THREE.Mesh(armGeo, goldMaterial);
    arms.rotation.z = Math.PI / 2;
    arms.position.y = 0.8;
    justiceGroup.add(arms);

    // Scales
    const scalePlateGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.05, 32);
    const scaleL = new THREE.Mesh(scalePlateGeo, goldMaterial);
    scaleL.position.set(-1.5, 0, 0);
    justiceGroup.add(scaleL);

    const scaleR = new THREE.Mesh(scalePlateGeo, goldMaterial);
    scaleR.position.set(1.5, 0, 0);
    justiceGroup.add(scaleR);

    const ropeGeo = new THREE.CylinderGeometry(0.01, 0.01, 0.8, 8);
    const ropeL = new THREE.Mesh(ropeGeo, goldMaterial);
    ropeL.position.set(-1.5, 0.4, 0);
    justiceGroup.add(ropeL);
    const ropeR = new THREE.Mesh(ropeGeo, goldMaterial);
    ropeR.position.set(1.5, 0.4, 0);
    justiceGroup.add(ropeR);

    scene.add(justiceGroup);

    // Position camera
    camera.position.z = 4.5;
    camera.position.y = 0.5;

    // Animation loop
    let animationFrameId: number;

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      // Slow rotation
      justiceGroup.rotation.y += 0.003;

      // Oscillating scales
      const time = Date.now() * 0.001;
      scaleL.position.y = Math.sin(time) * 0.1;
      scaleR.position.y = Math.cos(time) * 0.1;
      ropeL.position.y = 0.4 + (Math.sin(time) * 0.1) / 2;
      ropeR.position.y = 0.4 + (Math.cos(time) * 0.1) / 2;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handler
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth;
      height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
      if (renderer && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      // Dispose materials/geometries
      torsoGeo.dispose();
      headGeo.dispose();
      blindfoldGeo.dispose();
      armGeo.dispose();
      scalePlateGeo.dispose();
      ropeGeo.dispose();
      goldMaterial.dispose();
      blindfoldMaterial.dispose();
    };
  }, []);

  return <div ref={containerRef} className="w-full h-full min-h-[300px]" />;
}
