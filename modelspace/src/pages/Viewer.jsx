import { Link } from "react-router-dom";
import ViewerCanvas from "../components/ViewerCanvas";
import SettingsPanel from "../components/SettingsPanel";
import { Card } from "../components/Card_ui";


export default function Viewer() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_344px]">
      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Product preview</h2>
          <p className="text-xs text-muted">
            Inspect your model in an interactive 3D space.
          </p>
        </div>
        <ViewerCanvas />
        <p className="text-xs text-muted">
          Drag to rotate • Scroll to zoom • Right-click to pan
        </p>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="flex items-center justify-between">
            <div>
              <h4 className="font-semibold">Load another model</h4>
              <p className="text-xs text-muted">Upload a .glb or .gltf file</p>
            </div>
            <Link
              to="/upload"
              className="rounded-lg border border-line bg-field px-4 py-2"
            >
              Upload
            </Link>
          </Card>
          <Card>
            <h4 className="font-semibold">Quick controls</h4>
            <p className="text-xs text-muted">
              R Rotate • W Wireframe • 0 Reset view
            </p>
          </Card>
        </div>
      </section>
      <SettingsPanel />
    </div>
  );
}
