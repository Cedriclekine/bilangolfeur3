import React from "react";
import { createRoot } from "react-dom/client";
// 👈 Assurez-vous que le nom du fichier importé correspond (BilanGolfeur)
import BilanGolfeur from "./BilanGolfeur.jsx";

// 👈 Assurez-vous que le nom du fichier CSS correspond (index.css ou styles.css)
import "./index.css";

const rootElement = document.getElementById("root");
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <BilanGolfeur />
  </React.StrictMode>
);
