import React, { Component } from "react";

//  Prospectsform.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Prospector from "./prospector";

export default class Prospectsform extends Component {
  render() {
    return (
      <div id="basicComponentDiv" className="prospectsFormDiv">
        <Prospector />
        <style>
          {`
            div.prospectsFormDiv div.apple-picker-header {
              font-family: "Ubuntu", "Lucida Sans", "Segoe UI", "Roboto", sans-serif;
            }
            div.prospectsFormDiv div.apple-picker-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.prospectsFormDiv input {
              padding: .5em .6em;
              margin-bottom: 0.3em;
              margin-top: 0.2em;
              display: inline-block;
              border: 1px solid #ccc;
              box-shadow: inset 0 1px 3px #ddd;
              border-radius: 4px;
              vertical-align: middle;
              box-sizing: border-box;
            }
          `}
        </style>
      </div>
    );
  }
}
