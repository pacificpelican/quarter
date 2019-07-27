import React, { Component } from "react";

//  Carform.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Miler from "./miler";

export default class Carform extends Component {
  render() {
    return (
      <div id="basicComponentDiv" className="carMilesWrapper">
        <Miler />
        <style>{`
            div.carMilesWrapper div.apple-picker-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.carMilesWrapper input {
              border: 1px solid #ccc;
              box-shadow: inset 0 1px 3px #ddd;
              border-radius: 4px;
              vertical-align: middle;
              box-sizing: border-box;
            }
            div.carMilesWrapper select {
              height: 2.25em;
              border: 1px solid #ccc;
              background-color: #fff;
              -webkit-writing-mode: horizontal-tb !important;
            }
            div.carMilesWrapper textarea {
              width: calc(15vw + 15rem);
              height: 30vh;
              border: 1px solid #ccc;
            }
            div.carMilesWrapper input, div.carMilesWrapper select, div.carMilesWrapper textarea {
              padding: .5em .6em;
              margin-bottom: 0.3em;
              margin-top: 0.2em;
              display: inline-block;
            }
          `}</style>
      </div>
    );
  }
}
