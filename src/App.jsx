import React, { Suspense, useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Html, RoundedBox } from '@react-three/drei';
import { DemoScopeModel, ImportedScopeModel } from './components/ScopeModel.jsx';
import PortfolioScreen from './components/PortfolioScreen.jsx';
import CameraRig from './components/CameraRig.jsx';
import { MODEL_SOURCE, MODEL_ROTATION_DEGREES, CAMERA } from './config.js';

function LoadingLabel() {
  return (
    <Html center>
      <div className="loading-label">LOADING INSTRUMENT…</div>
    </Html>
  );
}

function Scene({ cameraCommandRef }) {
  const rotation = MODEL_ROTATION_DEGREES.map((degrees) => degrees * Math.PI / 180);

  return (
    <Canvas
      shadows
      dpr={[1, 1.7]}
      camera={{ position: CAMERA.startPosition, fov: 36, near: 0.1, far: 80 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.setClearColor('#ffffff', 1);
        gl.toneMappingExposure = 1.08;
      }}
    >
      <color attach="background" args={['#ffffff']} />
      <ambientLight intensity={1} />
      <directionalLight position={[4.5, 7, 5]} intensity={2.1} color="#d7e6ff" castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
      <pointLight position={[-4, 1.5, 3]} intensity={26} distance={10} color="#1768c7" />
      <pointLight position={[3, -0.5, -2]} intensity={12} distance={8} color="#4f89d9" />
      <spotLight position={[0, 6, -3]} angle={0.48} penumbra={0.7} intensity={38} color="#8199b9" />

      <group rotation={rotation}>
        <Suspense fallback={<LoadingLabel />}>
          {MODEL_SOURCE === 'obj' ? <ImportedScopeModel /> : <DemoScopeModel />}
          <PortfolioScreen />
        </Suspense>
      </group>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.52, 0]} receiveShadow>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#ffffff" roughness={0.82} metalness={0.1} />
      </mesh>
      <ContactShadows position={[0, -1.49, 0]} opacity={0.44} scale={9} blur={2.8} far={4} color="#000000" />
      <CameraRig commandRef={cameraCommandRef} />
    </Canvas>
  );
}

export default function App() {
  const cameraCommandRef = useRef(null);

  return (
    <main className="app-shell">
      <div className="scene-wrap">
        <Scene cameraCommandRef={cameraCommandRef} />
      </div>

      <header className="hud-header">
        <a className="wordmark" href="#top" aria-label="Portfolio home">
          <span className="wordmark-mark">Ω</span>
          <span>SCOPE<span className="wordmark-divider">/</span>PORTFOLIO</span>
        </a>
        <div className="hud-right">
          <span className="system-status"><i /> SYSTEM ONLINE</span>
          <span className="hud-version">DIGITAL INSTRUMENT · 001</span>
        </div>
      </header>

      <div className="camera-controls">
        <button className="control-button primary" onClick={() => cameraCommandRef.current?.('focus')}>
          <span className="button-crosshair">◎</span> FOCUS SCREEN
        </button>
        <button className="control-button" onClick={() => cameraCommandRef.current?.('reset')}>
          ↺ RESET VIEW
        </button>
      </div>

      <div className="hud-footer">
        <span>DRAG TO ROTATE <b>·</b> SCROLL TO ZOOM</span>
        <span>{MODEL_SOURCE === 'obj' ? 'FUSION MODEL' : 'PROTOTYPE MODEL'} <b>·</b> WEBGL</span>
      </div>
    </main>
  );
}
