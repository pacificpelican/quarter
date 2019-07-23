import React from 'react';
import { Router } from "@reach/router";
import {
  createMemorySource,
  createHistory,
  LocationProvider
} from "@reach/router"

import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Spiralviewer from "./Spiralviewer";

import AllTabs from "./Tabs";
import Edit from "./Edit";
import Delete from "./Delete";
import Settings from "./Settings";

let source = createMemorySource("/starting/url");
let history = createHistory(source);

function App() {
  return (
    <LocationProvider history={history}>
      <Router>
        <AllTabs default />
        <AllTabs path="/" />
        <AllTabs path="/tabs" />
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
    </LocationProvider>
  )
}

export default App;
