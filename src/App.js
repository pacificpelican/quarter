import React from 'react';
import { Router } from "@reach/router";

import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Spiralviewer from "./Spiralviewer";

import AllTabs from "./Tabs";
import Edit from "./Edit";
import Delete from "./Delete";
import Settings from "./Settings";

function App() {
  return (
    <React.Fragment>
      <Router>                         
        <AllTabs path="/"/>                
        <Objectbrowser path="Objectbrowser" />
        <Desk path="Desk" />
        <Spiral path="Spiral" />
        <Spiralviewer path="Spiralviewer" />
        <Edit path="Edit/:tuple/:val/:store/:table/:objprop" />
        <Edit path="Edit" />
        <Delete path="Delete" />
        <Delete path="Delete/:tuple/:val/:store/:table/:objprop" />
        <Settings path="Settings" />
      </Router>
      <style global>{`
         
        `}</style>
    </React.Fragment>
  );
}

export default App;
