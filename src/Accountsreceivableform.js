import React, { Component } from "react";

//  Accountsreceivableform.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Receiver from "./receiver";

export default class Accountsreceivableform extends Component {
  render() {
    return (
      <div id="basicComponentDiv" className="arForm">
        <Receiver />
        <style global>
          {`
            div.arForm div.apple-picker-header {
              font-family: "Ubuntu", "Lucida Sans", "Segoe UI", "Roboto", sans-serif;
            }
            div.arForm div.apple-picker-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.arForm input {
              display: inline-block;
              border: 1px solid #ccc;
              box-shadow: inset 0 1px 3px #ddd;
              border-radius: 4px;
              vertical-align: middle;
              box-sizing: border-box;
            }
            div.arForm select {
              height: 2.25em;
              border: 1px solid #ccc;
              background-color: #fff;
              -webkit-writing-mode: horizontal-tb !important;
            }
            div.arForm input, div.arForm select {
              padding: .5em .6em;
              margin-bottom: 0.3em;
              margin-top: 0.2em;
              display: inline-block;
            }
          `}
        </style>
      </div>
    );
  }
}
