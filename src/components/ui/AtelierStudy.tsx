import { Component, ReactNode, useMemo, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { BufferGeometry, CatmullRomCurve3, DoubleSide, PlaneGeometry, TubeGeometry, Vector3 } from 'three';
import { RotateCcw, RotateCw } from 'lucide-react';

interface StudyColors {
  wine: string;
  champagne: string;
  ivory: string;
}

function PleatedPanel({ angle, colors }: { angle: number; colors: StudyColors }) {
  const geometry = useMemo(() => {
    const panel = new PlaneGeometry(3.8, 2.5, 160, 36);
    const positions = panel.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const u = (x + 1.9) / 3.8;
      const v = (y + 1.25) / 2.5;
      const fold = Math.sin(u * Math.PI * 18 + v * .8);
      positions.setZ(i, .22 * fold * (.72 + v * .28) + .14 * Math.sin(u * Math.PI));
    }
    positions.needsUpdate = true;
    panel.computeVertexNormals();
    return panel;
  }, []);
  const seams = useMemo(() => {
    const positions = geometry.attributes.position;
    return [0, 36].map(row => {
      const points = [];
      for (let col = 0; col <= 160; col += 2) {
        const index = row * 161 + col;
        points.push(new Vector3(positions.getX(index), positions.getY(index), positions.getZ(index) + .012));
      }
      return new TubeGeometry(new CatmullRomCurve3(points), 160, .008, 5, false);
    });
  }, [geometry]);

  useEffect(() => () => {
    geometry.dispose();
    seams.forEach((seam: BufferGeometry) => seam.dispose());
  }, [geometry, seams]);

  return (
    <group rotation={[.08, angle, -.07]}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color={colors.wine} roughness={.34} metalness={.32} side={DoubleSide} />
      </mesh>
      {seams.map((seam, i) => <mesh key={i} geometry={seam}><meshStandardMaterial color={colors.champagne} roughness={.4} /></mesh>)}
    </group>
  );
}

class CanvasBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    return this.state.failed
      ? <div className="study-fallback">3D preview unavailable on this device.</div>
      : this.props.children;
  }
}

export default function AtelierStudy() {
  const [angle, setAngle] = useState(0);
  const colors = useMemo<StudyColors>(() => {
    const tokens = getComputedStyle(document.documentElement);
    const read = (name: string) => tokens.getPropertyValue(name).trim();
    return {
      wine: read('--pff-muted-wine'),
      champagne: read('--pff-champagne'),
      ivory: read('--pff-ivory'),
    };
  }, []);
  const adjust = (delta: number) => setAngle(current => Math.max(-.85, Math.min(.85, current + delta)));
  return (
    <section className="atelier-study" aria-label="Interactive atelier study">
      <div className="study-canvas">
        <CanvasBoundary>
          <Canvas frameloop="demand" camera={{ position: [0, 0, 6.4], fov: 39 }} dpr={[1, 1.5]} fallback={<div className="study-fallback">3D preview unavailable on this device.</div>}>
            <ambientLight intensity={1.25} />
            <directionalLight position={[3, 4, 5]} intensity={3} color={colors.ivory} />
            <directionalLight position={[-4, 0, 2]} intensity={1.2} color={colors.champagne} />
            <PleatedPanel angle={angle} colors={colors} />
          </Canvas>
        </CanvasBoundary>
      </div>
      <div className="study-copy">
        <h3>A study in pleats</h3>
        <p className="text-secondary">A digital study of folded surfaces and edge stitching. Turn the panel to see how its form changes in the light.</p>
        <div className="study-controls">
          <button type="button" onClick={() => adjust(-.25)} disabled={angle <= -.85} aria-label="Rotate study left"><RotateCcw size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => adjust(.25)} disabled={angle >= .85} aria-label="Rotate study right"><RotateCw size={18} aria-hidden="true" /></button>
          <button type="button" onClick={() => setAngle(0)}>Reset</button>
        </div>
      </div>
    </section>
  );
}

