import { BrowserRouter as Router, Route, Switch } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Generos from "./pages/Generos";
import Directores from "./pages/Directores";
import Productoras from "./pages/Productoras";
import Tipos from "./pages/Tipos";
import Media from "./pages/Media";
import EditMedia from "./pages/EditMedia";

function App() {
  return (
    <Router>
      <Navbar />

      <Switch>
        <Route exact path="/" component={Home} />
        <Route path="/generos" component={Generos} />
        <Route path="/directores" component={Directores} />
        <Route path="/productoras" component={Productoras} />
        <Route path="/tipos" component={Tipos} />
        <Route path="/media" component={Media} />
        <Route path="/editar-media/:id" component={EditMedia} />
      </Switch>

    </Router>
  );
}

export default App;
