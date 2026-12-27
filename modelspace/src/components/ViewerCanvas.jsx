import { Component, Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Bounds, Center, Environment} from "@react-three/drei";
import { MOUSE } from "three";
import { RotateCw, ZoomIn, Move } from "lucide-react";
import Model from "./Model";
import { useViewer } from "../context/ViewerContext";

const tools = [
  { mode: "ROTATE", label: "Rotate", icon: RotateCw },
  { mode: "DOLLY", label: "Zoom", icon: ZoomIn },
  { mode: "PAN", label: "Pan", icon: Move },
];

// Stops a broken file from crashing the whole app
class ErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <p className="grid h-full place-items-center text-muted">
        Could not load this model. Try another file.
      </p>
    ) : (
      this.props.children
    );
  }
}

export default function ViewerCanvas() {
  const { model, background, wireframe } = useViewer();
  console.log("model kya hai ",model)
  const [mode, setMode] = useState("ROTATE");

  return (
    <div className="relative h-[620px] overflow-hidden rounded-xl border border-line">
      <ErrorBoundary key={model?.url}>
        <Canvas camera={{ position: [3, 2, 5], fov: 45 }}>
          <color attach="background" args={[background]} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[5, 8, 5]} intensity={1.5} />

          <Suspense fallback={null}>
            <Environment preset="studio" />
            {model && (
              <Bounds key={model.url} fit clip observe margin={1.2}>
                <Center>
                  <Model url={model.url} wireframe={wireframe} />
                </Center>
              </Bounds>
            )}
          </Suspense>

          <OrbitControls
            makeDefault
            mouseButtons={{
              LEFT: MOUSE[mode],
              MIDDLE: MOUSE.DOLLY,
              RIGHT: MOUSE.PAN,
            }}
          />
        </Canvas>
      </ErrorBoundary>

      {!model && (
        <p className="pointer-events-none absolute inset-0 grid place-items-center text-muted">
          Upload a model to preview it
        </p>
      )}

      <div className="absolute bottom-6 left-1/2 flex -translate-x-1/2 gap-2 rounded-xl border border-line bg-panel p-2">
        {tools.map(({ mode: value, label, icon: Icon }) => (
          <button
            key={value}
            onClick={() => setMode(value)}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-xs ${
              mode === value ? "bg-active" : "bg-field text-muted"
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>
    </div>
  );
}
