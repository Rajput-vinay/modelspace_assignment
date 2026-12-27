import { Card } from "../components/Card_ui";
import { Button } from "../components/Button_ui";
import { useEffect, useState } from "react";
import { useViewer } from "../context/ViewerContext";
import { useNavigate } from "react-router-dom";
import { getSettings } from "../utlis/api";

export default function Settings() {
  const [items, setItems] = useState([]);
  const [message, setMessage] = useState("Loading...");

  const { applySettings } = useViewer();
  const navigate = useNavigate();

  useEffect(() => {
    getSettings()
      .then((data) => {
        setItems(data);

        setMessage(
          data.length ? "" : "No saved settings yet. Save one from the viewer.",
        );
      })
      .catch((err) => {
        setMessage(err.message || "Failed to fetch settings");
      });
  }, []);

  function load(item) {
    applySettings(item);
    navigate("/");
  }

  return (
    <div className="max-w-3xl space-y-4">
      <h2 className="text-xl font-semibold">
        Your saved viewer configurations
      </h2>

      {message && <p className="text-muted">{message}</p>}

      {items.map((item) => (
        <Card key={item._id} className="flex items-center gap-4">
          <span
            className="size-12 rounded-xl border border-line"
            style={{ background: item.background }}
          />

          <div className="flex-1">
            <p className="font-semibold">
              {new Date(item.createdAt).toLocaleString()}
            </p>

            <p className="text-xs text-muted">
              {item.background} · Wireframe {item.wireframe ? "on" : "off"}
            </p>
          </div>

          <Button onClick={() => load(item)}>Load</Button>
        </Card>
      ))}
    </div>
  );
}
