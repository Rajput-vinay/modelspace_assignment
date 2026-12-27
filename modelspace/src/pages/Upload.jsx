import { ArrowUp } from "lucide-react";
import { Card } from "../components/Card_ui";
import { useNavigate } from "react-router-dom";
import { useViewer } from "../context/ViewerContext";

export default function Upload() {
  const {loadFile,uploading} = useViewer()
  const navigate = useNavigate()
  const open = async (file) =>{ 
    if(!uploading && (await loadFile(file))) navigate("/")}
  return (
    <>
      <h2 className="text-xl font-semibold">
        Add a 3D model to your workspace
      </h2>
      <p className="text-muted">
        Upload a GLB or GLTF file to preview it in the 3D viewer.
      </p>

      <div className="mx-auto mt-10 max-w-3xl space-y-6" onDrop={(e) => {e.preventDefault(); open(e.dataTransfer.files[0])}} onDragOver={(e) => e.preventDefault()}>
        <Card className="p-8">
          <div className="flex flex-col items-center rounded-xl border border-accent bg-canvas px-4 py-12 text-center">
            <ArrowUp size={44} className="text-accent" />
            <h3 className="mt-4 text-xl font-semibold">
              Drag and drop your 3D model
            </h3>
            <p className="text-muted">
              or click below to browse from your computer
            </p>
            <label className="mt-6 cursor-pointer rounded-lg bg-accent px-8 py-2.5 font-semibold">
             {uploading ? "Uploading...":"Browse Files"}
              <input type="file" accept=".glb,.gltf" className="hidden" onChange={(e) => open(e.target.files[0])} />
            </label>
          </div>
          <p className="mt-6 text-xs text-muted">
            Supported: .GLB, .GLTF (maximum 50 MB)
          </p>
        </Card>
        <Card>
          <h4 className="font-semibold">What happens next?</h4>
          <p className="text-xs text-muted">
            1. Select a model · 2. Upload to server · 3. Open in 3D viewer
          </p>
        </Card>
      </div>
    </>
  );
}
