import React from "react";
import { Outlet } from "react-router-dom";
import { Navbar, Footer } from "./components";

const App = () => {
  return (
    <div className="relative min-h-screen bg-[#eaeaea] dark:bg-[#13131a] flex flex-col">
      <Navbar />
      <main className="flex-1 w-full max-w-7xl mx-auto sm:p-8 p-4">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default App;
