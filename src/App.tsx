import { useEffect } from "react";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";

export default function App() {
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }, []);

  return (
    <Layout>
      <HomePage />
    </Layout>
  );
}
