import NavBar from "./components/NavBar";
import Home from "./components/Home";
import Contact from "./components/Contact";
import About from "./components/About";
import Collection from "./components/collection";

import "./index.css";
function App() {
  return (
    <div>
      <NavBar />
      <div className="container_main">
        <div className="container_main2">
          <Home />
          <About />
          <Collection />
          <Contact />
        </div>
      </div>
    </div>
  );
}

export default App;
