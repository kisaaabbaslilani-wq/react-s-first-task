import React from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Sidebar from "./components/Sidebar";
import { Main, Hero } from "./components/Main";
import "./App.css";

const App = () => {
  return (
  <div className="app-container">
      <Header />

      <div className="content">
        <Sidebar />

        <div className="main-area">
          <Main />
          <Hero />
        </div>
      </div>

      <Footer />
    </div>
  );
};


export default App;



