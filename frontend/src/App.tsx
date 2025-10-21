import { Outlet } from "react-router-dom";
import { Navbar } from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6">
        <Outlet />
      </div>
    </>
  );
}

export default App;
