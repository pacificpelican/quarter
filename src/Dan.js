import React from "react";

import danAndMango from "./Dan-and-Mangoran-July-2019.jpg";

export default function () {
  return (
    <div id="Dan_">
  
        
        <section id="image-d-m">
          <img src={danAndMango} alt="Dan and parrot Mangoran" id="dm" />
        </section>

      <section className="caption">
        <span>The Development Team at <a href="https://pacificio.com">pacific IO</a></span>  
      </section>
      <br /><br />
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