import React, { Component } from "react";

//  Accountspayableform.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Payer from "./payer";

export default class Accountspayableform extends Component {
  render() {
    return (
      <div id="basicComponentDiv" className="apForm">
        <Payer />
        <style global>
          {`
            div.apForm div.apple-picker-header {
              font-family: "Ubuntu", "Lucida Sans", "Segoe UI", "Roboto", sans-serif;
            }
            div.apForm div.apple-picker-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.apForm input {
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
