import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA, MODEL_ROTATION_DEGREES, SCREEN } from '../config.js';

const modelEuler = new THREE.Euler(
  THREE.MathUtils.degToRad(MODEL_ROTATION_DEGREES[0]),
  THREE.MathUtils.degToRad(MODEL_ROTATION_DEGREES[1]),
  THREE.MathUtils.degToRad(MODEL_ROTATION_DEGREES[2]),
  'XYZ',
);

function rotatePoint(point) {
  return new THREE.Vector3(...point).applyEuler(modelEuler);
}

export default function CameraRig({ commandRef }) {
  const controlsRef = useRef(null);
  const animationRef = useRef(null);
  const { camera } = useThree();

  useEffect(() => {
    commandRef.current = (mode) => {
      if (mode === 'focus') {
        const target = rotatePoint(SCREEN.position);
        const offset = rotatePoint(CAMERA.focusOffset);
        animationRef.current = {
          target,
          position: target.clone().add(offset),
        };
      } else {
        animationRef.current = {
          target: rotatePoint(CAMERA.startTarget),
          position: rotatePoint(CAMERA.startPosition),
        };
        
      }
    };

    return () => {
      commandRef.current = null;
    };
  }, [commandRef]);

  useFrame((_, delta) => {
    const animation = animationRef.current;
    const controls = controlsRef.current;
    if (!animation || !controls) return;

    const smoothing = 1 - Math.exp(-5.5 * delta);
    camera.position.lerp(animation.position, smoothing);
    controls.target.lerp(animation.target, smoothing);
    controls.update();

    if (camera.position.distanceTo(animation.position) < 0.006 && controls.target.distanceTo(animation.target) < 0.006) {
      camera.position.copy(animation.position);
      controls.target.copy(animation.target);
      controls.update();
      animationRef.current = null;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={CAMERA.startTarget}
      enablePan={false}
      enableDamping
      dampingFactor={0.1}
      rotateSpeed={0.72}
      zoomSpeed={0.72}
      minDistance={CAMERA.minDistance}
      maxDistance={CAMERA.maxDistance}
      minPolarAngle={0.18}
      maxPolarAngle={Math.PI - 0.18}
    />
  );
}
