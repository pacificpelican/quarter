import React, { Component } from "react";

//  Expenseform.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Expenser from "./expenser";

export default class Expenseform extends Component {
  render() {
    return (
      <div id="basicComponentDiv" className="expenseForm">
        <Expenser />
        <style global>
          {`
            div.expenseForm div.apple-picker-header {
              font-family: "Ubuntu", "Lucida Sans", "Segoe UI", "Roboto", sans-serif;
            }
            div.expenseForm div.apple-picker-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.expenseForm input {
              display: inline-block;
              border: 1px solid #ccc;
              box-shadow: inset 0 1px 3px #ddd;
              border-radius: 4px;
              vertical-align: middle;
              box-sizing: border-box;
            }
            div.expenseForm select {
              height: 2.25em;
              border: 1px solid #ccc;
              background-color: #fff;
              -webkit-writing-mode: horizontal-tb !important;
            }
            div.expenseForm input, div.expenseForm select {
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
