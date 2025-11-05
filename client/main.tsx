import "./global.css";
import { createRoot, Root } from "react-dom/client";
import App from "./App";

let root: Root | null = null;

function render() {
  const container = document.getElementById("root");
  if (!container) return;

  if (!root) {
    root = createRoot(container);
  }
  root.render(<App />);
}

render();

if (import.meta.hot) {
  import.meta.hot.accept("./App", () => {
    render();
  });
}
