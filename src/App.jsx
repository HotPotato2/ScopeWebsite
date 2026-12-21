import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Html } from '@react-three/drei';
import { DemoScopeModel, ImportedScopeModel } from './components/ScopeModel.jsx';
import PortfolioScreen from './components/PortfolioScreen.jsx';
import CameraRig from './components/CameraRig.jsx';
import { MODEL_SOURCE, MODEL_ROTATION_DEGREES, CAMERA } from './config.js';

const FLOOR_Y = -1.52;
const SHADOW_Y = -1.49;

function LoadingLabel() {
  return (
    <Html center>
      <div className="loading-label">LOADING INSTRUMENT…</div>
    </Html>
  );
}

function LightingSetup() {
  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight
        position={[4.5, 7, 5]}
        intensity={2.1}
        color="#d7e6ff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-4, 1.5, 3]} intensity={26} distance={10} color="#1768c7" />
      <pointLight position={[3, -0.5, -2]} intensity={12} distance={8} color="#4f89d9" />
      <spotLight position={[0, 6, -3]} angle={0.48} penumbra={0.7} intensity={38} color="#8199b9" />
    </>
  );
}

function FloorAndShadow() {
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, FLOOR_Y, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#ffffff" roughness={0.82} metalness={0.1} />
      </mesh>
      <ContactShadows
        position={[0, SHADOW_Y, 0]}
        opacity={0.84}
        scale={9}
        blur={2.8}
        far={4}
        color="#000000"
      />
    </>
  );
}

function Scene({ cameraCommandRef }) {
  const rotation = MODEL_ROTATION_DEGREES.map((degrees) => (degrees * Math.PI) / 180);
  const ActiveModel = MODEL_SOURCE === 'obj' ? ImportedScopeModel : DemoScopeModel;

  const handleCanvasCreated = ({ gl }) => {
    gl.setClearColor('#ffffff', 1);
    gl.toneMappingExposure = 1.08;
  };

  return (
    <Canvas
      shadows
      dpr={[1, 1.7]}
      camera={{ position: CAMERA.startPosition, fov: 36, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={handleCanvasCreated}
    >
      <color attach="background" args={['#ffffff']} />
      <LightingSetup />

      <group rotation={rotation}>
        <Suspense fallback={<LoadingLabel />}>
          <ActiveModel />
          <PortfolioScreen />
        </Suspense>
      </group>

      <FloorAndShadow />
      <CameraRig commandRef={cameraCommandRef} />
    </Canvas>
  );
}

function HudHeader({ rightText }) {
  return (
    <header className="hud-header">
      <a className="wordmark" href="#top" aria-label="Portfolio home">
        <span>
          Zachary's Engineering Portfolio Website!s
        </span>
      </a>
      {rightText ? <span className="hud-header-right">{rightText}</span> : null}
    </header>
  );
}

function CameraControls({ onCommand }) {
  return (
    <div className="camera-controls">
      <button className="control-button primary" onClick={() => onCommand('focus')}>
         FOCUS SCREEN
      </button>
      <button className="control-button" onClick={() => onCommand('reset')}>
         RESET VIEW
      </button>
    </div>
  );
}

function HudFooter({ modelLabel }) {
  return (
    <div className="hud-footer">
    </div>
  );
}

export default function App() {
  const cameraCommandRef = useRef(null);
  const modelLabel = MODEL_SOURCE === 'obj' ? 'FUSION MODEL' : 'PROTOTYPE MODEL';
  const triggerCamera = (action) => cameraCommandRef.current?.(action);

  return (
    <main className="app-shell">
      <div className="scene-wrap">
        <Scene cameraCommandRef={cameraCommandRef} />
      </div>

      <HudHeader rightText="Rotate: Click&Drag, to Zoom: Scroll" />
      <CameraControls onCommand={triggerCamera} />
    </main>
  );
}
