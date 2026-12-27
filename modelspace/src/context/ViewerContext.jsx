import { createContext, useContext, useEffect, useState } from "react";
import { uploadModel, getSettings } from "../utlis/api";

const ViewerContext = createContext(null);

export function ViewerProvider({ children }) {
  const [model, setModel] = useState(null);
  const [background, setBackground] = useState("#14182b");
  const [wireframe, setWireframe] = useState(false);
  const [uploading, setUploading] = useState(false);

  function applySettings(setting) {
    if (!setting) return;

    setBackground(setting.background);
    setWireframe(setting.wireframe);
  }

  // Fetch saved settings
  useEffect(() => {
    getSettings()
      .then((data) => {
        const latest = Array.isArray(data) ? data[0] : data;

        if (latest) {
          applySettings(latest);
        }
      })
      .catch((error) => {
        console.error("Settings fetch error:", error.message);
      });
  }, []);

  // Upload 3D model
  async function loadFile(file) {
    if (!file) return false;

    if (!/\.(glb|gltf)$/i.test(file.name) || file.size > 50 * 1024 * 1024) {
      alert("Choose a .glb or .gltf file under 50 MB");
      return false;
    }

    setUploading(true);

    try {
      const uploadedModel = await uploadModel(file);

      setModel(uploadedModel);

      return true;
    } catch (error) {
      console.error("Upload error:", error.message);
      alert(error.message);

      return false;
    } finally {
      setUploading(false);
    }
  }

  const value = {
    model,
    loadFile,
    background,
    setBackground,
    wireframe,
    setWireframe,
    uploading,
    applySettings,
  };

  return (
    <ViewerContext.Provider value={value}>{children}</ViewerContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useViewer = () => useContext(ViewerContext);
