import { Button } from "./Button_ui";
import { Card } from "./Card_ui";
import { Toggle } from "./Toggle_ui";
import { useViewer } from "../context/ViewerContext";
import { useState } from "react";
import { saveSettings } from "../utlis/api";

const colors = ["#14182b", "#f2f2f5", "#333d57", "#402661"];

export default function SettingsPanel() {
  const {model,background,setBackground,wireframe,setWireframe} = useViewer()
  const [status,setStatus] = useState("")

  async function handleSave(){
    setStatus("Saving...")
    try {
      console.log({background,wireframe})
      await saveSettings({background,wireframe})
      setStatus("Saved")
    } catch (error) {
      console.log(error)
      setStatus("err",error.message)
    }
  }
  return (
    <Card className="space-y-5">
      <div>
        <h3 className="text-base font-semibold">Viewer settings</h3>
        <p className="text-xs text-muted">Customize how your model looks.</p>
      </div>

      <div className="border-t border-line pt-5">
        <h4 className="mb-3 font-semibold">Background color</h4>
        <div className="flex gap-4">
          {colors.map((color) => (
            <input
              key={color}
              type="radio"
              name="background"
              aria-label={color}
              checked={background === color}
              style={{ backgroundColor: color }}
              onChange={() => setBackground(color)}
              className="h-10 w-12 appearance-none rounded-lg border border-line checked:border-2 checked:border-accent"
            />
          ))}
        </div>
        <label className="mt-4 flex items-center gap-3 text-xs text-muted">
          <input
            type="color"
            value={background}
            onChange={(e) => setBackground(e.target.value)}
            // className="mt-1 block w-48 rounded-lg border border-line bg-field px-3 py-2 text-ink"
          />
          {background.toUpperCase()}
        </label>
      </div>

      <label className="flex items-center justify-between rounded-lg border border-line bg-field p-3">
        <span>Wireframe mode</span>
        <Toggle
          checked={wireframe}
          onChange={(e) => setWireframe(e.target.checked)}
        />
      </label>

      <div className="border-t border-line pt-5">
        <h4 className="font-semibold">Model information</h4>
        <p className="mt-2 break-all">{model?.name ?? "No model loaded"}</p>
        {model && (
          <p className="text-xs text-emerald-400">
            {(model.size / 1024 / 1024).toFixed(1)} MB • Ready
          </p>
        )}
      </div>

      <Button className="w-full" onClick={handleSave}>Save viewer settings</Button>
      <p className="text-xs text-muted">{status}</p>
    </Card>
  );
}
