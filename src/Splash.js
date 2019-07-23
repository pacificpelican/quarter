import React from "react";

import logo from "./quarter-logo-mini.png";
import Tabspage from "./Tabs";

export default function () {
  return (
    <React.Fragment>
      <div id="splash">
        <p><img src={logo} id="logo1" alt="logo" /></p>
        <h3><a href="/tabs">Quarter</a></h3>
      </div>
      <style>{`
        img#dm {
          width: calc(40px + 20vw);
        }
        div#Dan_ {
          margin-left: calc(1vw + 5px);
          background: azure;
        }
        aside#grid {
          display: flex;
        }
        div#splash {
          display: flex
        }
        img#logo1 {
          width: calc(10px + 3vw);
        }
      `}</style>

    </React.Fragment>
  )
}