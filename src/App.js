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
    <Router>   
        <Route component={Splash} path="/" />                    
        <Route component={AllTabs} path="/tabs" />               
        <Route component={Objectbrowser} path="/Objectbrowser" />            
        <Route component={Desk} path="/Desk" />           
        <Route component={Spiral} path="/Spiral" />  
        <Route component={Delete} path="Delete" /> 
        <Route component={Delete} path="Delete/:tuple/:val/:store/:table/:objprop" /> 
        <Route component={Edit} path="Edit" />
        <Route component={Edit} path="Edit/:tuple/:val/:store/:table/:objprop" />
        <Route component={Settings} path="/Settings" />
    </Router>
  )
}

export default App;
