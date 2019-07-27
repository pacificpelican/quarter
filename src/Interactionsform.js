import React, { Component } from "react";

//  Interactionsform.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Interacter from "./interacter";

export default class Interactionsform extends Component {
  render() {
    return (
      <div id="basicComponentDiv" className="interactionsForm">
        <Interacter />
        <style>
          {`
            div.interactionsForm div.apple-picker-header {
              font-family: "Ubuntu", "Lucida Sans", "Segoe UI", "Roboto", sans-serif;
            }
            div.interactionsForm div.apple-picker-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.interactionsForm input {
              border: 1px solid #ccc;
              box-shadow: inset 0 1px 3px #ddd;
              border-radius: 4px;
              vertical-align: middle;
              box-sizing: border-box;
            }
            div.interactionsForm select {
              height: 2.25em;
              border: 1px solid #ccc;
              background-color: #fff;
              -webkit-writing-mode: horizontal-tb !important;
            }
            div.interactionsForm textarea {
              width: calc(15vw + 10rem);
              height: 30vh;
              border: 1px solid #ccc;
            }
            div.interactionsForm input, div.interactionsForm select, div.interactionsForm textarea {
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
