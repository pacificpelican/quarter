import React from "react";

import danAndMango from "./Dan-and-Mangoran-July-2019.jpg";
import Tabspage from "./Tabs";

export default function () {
  return (
    <div id="splash">
        <a href="/tabs">Quarter</a>
        {/* <a href="/Objectbrowser">Objectbrowser</a>
        <a href="/Desk">Desk</a> */}
      <br />
        {/* <Tabspage /> */}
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
      `}</style>
    </div>
  )
}