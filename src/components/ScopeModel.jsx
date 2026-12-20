import React, { useMemo, useEffect } from 'react';import * as THREE from 'three';
import { RoundedBox, Cylinder, Box } from '@react-three/drei';
import { useLoader } from '@react-three/fiber';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { MTLLoader } from 'three/addons/loaders/MTLLoader.js';
import { MODEL_FILES, MODEL_TARGET_SIZE } from '../config.js';

/** A built-in stand-in so the prototype runs before the Fusion files are added. */
export function DemoScopeModel() {
  const knobXs = [0.82, 1.48];
  const buttonXs = [0.78, 1.12, 1.46];
  return (
    <group>
    </group>
  );
}

/** Loads the Fusion OBJ + MTL and normalizes it into a predictable size. */
export function ImportedScopeModel() {
  const materials = useLoader(MTLLoader, MODEL_FILES.mtl);
  const source = useLoader(OBJLoader, MODEL_FILES.obj, (loader) => {
    materials.preload();
    loader.setMaterials(materials);
  });

  const normalized = useMemo(() => {
    const clone = source.clone(true);
    clone.updateMatrixWorld(true);

    const bounds = new THREE.Box3().setFromObject(clone);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    bounds.getSize(size);
    bounds.getCenter(center);

    const longestDimension = Math.max(size.x, size.y, size.z) || 1;
    const scale = MODEL_TARGET_SIZE / longestDimension;
    clone.scale.setScalar(scale);
    clone.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
    clone.updateMatrixWorld(true);

    clone.traverse((child) => {
  if (child.isMesh) {
    child.castShadow = true;
    child.receiveShadow = true;
    child.geometry.computeVertexNormals();

    // Keep the original Fusion material
    const mats = Array.isArray(child.material)
      ? child.material
      : [child.material];

    mats.forEach((material) => {
      if (material) {
        material.side = THREE.DoubleSide;
        material.needsUpdate = true;
      }
    });

    // Add dark CAD-style edge lines
    const edges = new THREE.EdgesGeometry(
      child.geometry,
      9
    );

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: '#000000',
      transparent: true,
      opacity: 1,
    });

    const edgeLines = new THREE.LineSegments(
      edges,
      edgeMaterial
    );

    child.add(edgeLines);
  }
});

    return clone;
  }, [source]);

  return <primitive object={normalized} />;
}
