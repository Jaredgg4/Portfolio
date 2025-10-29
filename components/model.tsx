"use client"

import { useFrame } from '@react-three/fiber'
import { useRef, useEffect, useState } from 'react'
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export default function Model({ position }: { position: [number, number, number], size?: [number, number, number], color?: string }) {
    const ref = useRef<THREE.Group | THREE.Object3D | null>(null)
    const [model, setModel] = useState<THREE.Group | null>(null)

    useEffect(() => {
        const loader = new GLTFLoader();
        loader.load(
            '/models/3D_Logo.glb',
            (gltf) => {
                const scene = gltf.scene;
                
                // Center the model
                const box = new THREE.Box3().setFromObject(scene);
                const center = box.getCenter(new THREE.Vector3());
                scene.position.sub(center);
                
                // Scale the model
                scene.scale.set(1.5, 1.5, 1.5);
                
                // Apply forest green color to all meshes
                const forestGreen = new THREE.Color(0x228B22);
                scene.traverse((child) => {
                    if ((child as THREE.Mesh).isMesh) {
                        const mesh = child as THREE.Mesh;
                        if (mesh.material) {
                            const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
                            materials.forEach((mat) => {
                                if (mat instanceof THREE.MeshStandardMaterial || mat instanceof THREE.MeshPhongMaterial || mat instanceof THREE.MeshBasicMaterial) {
                                    mat.color = forestGreen;
                                    mat.transparent = false;
                                    mat.opacity = 1;
                                    mat.needsUpdate = true;
                                }
                            });
                        }
                    }
                });
                
                setModel(scene);
            },
            undefined,
            (error) => {
                console.error('Error loading GLTF model:', error);
            }
        );
    }, []);

    useFrame((state, delta) => {
        if (ref.current) {
            ref.current.rotation.y += delta * 0.75
        }
    })
    
    return (
        <group position={position}>
            {model && <primitive ref={ref} object={model} />}
        </group>
    )
}
