import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Viewer from "./pages/Viewer";
import Upload from "./pages/Upload";
import Settings from "./pages/Settings";
import { ViewerProvider } from "./context/ViewerContext";


export default function App() {
  return (
    <ViewerProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Viewer />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ViewerProvider>
  );
}
