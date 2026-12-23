import { useState } from "react";
import Navbar from "./components/navbar";
import Products from "./pages/Products";
import AppRoutes from "./routes/AppRoutes";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div className="App bg-gray-800 h-full w-screen text-white">
        <Navbar />
        <AppRoutes />
        <div>
          <Products />
        </div>
      </div>
    </>
  );
}

export default App;
