import React from 'react';
// import { Router } from "@reach/router";
// import {
//   createMemorySource,
//   createHistory,
//   LocationProvider
// } from "@reach/router"

import { BrowserRouter as Router, Route } from "react-router-dom";

import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Spiralviewer from "./Spiralviewer";

import AllTabs from "./Tabs";
import Edit from "./Edit";
import Delete from "./Delete";
import Settings from "./Settings";
import Splash from "./Splash";

function App() {
  return (
    <AllTabs />
  )
}

export default App;
