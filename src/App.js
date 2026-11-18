import "./App.css";

import Layout from "./components/Layout/Layout";
import { CatalogProvider } from "./custom-hooks/useCatalog";

function App() {
  return <CatalogProvider><Layout /></CatalogProvider>;
}

export default App;
