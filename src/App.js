import React from "react";
import { Route, Switch, HashRouter } from "react-router-dom";
import "./App.css";
import Sorting from "./components/Sorting/Sorting";
import Home from "./components/Home";
import Pathfinding from "./components/Pathfinding/Pathfinding";
import ConvexHull from "./components/ConvexHull/ConvexHull";
function App() {
  return (
    <div className="App">
      <HashRouter>
        <div>
          <Switch>
            <Route path="/pathfind" component={Pathfinding} />
            <Route path="/sorting" component={Sorting} />
            <Route path="/convexhull" component={ConvexHull} />
            <Route path="/" component={Home} />
          </Switch>
        </div>
      </HashRouter>
    </div>
  );
}

export default App;
