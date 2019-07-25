//  seis copyright 2017-2019
//  Spreadsheet.js
//  via mlBench & danmckeown.info
import React, { Component } from "react";

import SpreadsheetCoreRecursiveClick from "./SpreadsheetCoreRecursiveEmbedClick";

import eqSet from "./eqset";
import noTrueArraysMan from "./notruearraysman";

class Spreadsheet extends Component {
  keyLibrary = new Set();
  lastOne = [];

  goBack() {
    window.history.back();
  }

  forEachDb(objArr) {
    for (let o of objArr) {
      let keyset = Object.keys(o);

      if (keyset !== this.keyLibrary.keys()) {
        for (let z of keyset) {
          this.keyLibrary.add(z);
        }
      }
    }
    return null;
  }

  forEachDbEntry(objArr) {
    let retArr = [];

    for (let o of objArr) {
      let innerSet = new Set(Object.keys(o));
      let innerLibrary = new Set([...this.keyLibrary]);

      if (eqSet(innerSet, innerLibrary)) {
        console.log("matches keyLibrary");
      } else {
        console.log("fails to match keyLibrary");
      }

      let keyset = new Set(Object.keys(o));

      if (keyset !== this.keyLibrary.keys()) {
        for (let z of keyset) {
          this.keyLibrary.add(z);
        }
      }
    }
    return null;
  }

  render(props) {
    console.log("table prop in Spreadsheet: " + this.props.table);
    let g = noTrueArraysMan(this.props.dbdataArr);

    const theStore = this.props.store;
    const theTable = this.props.table;

    console.log("keyLibrary: " + this.keyLibrary);

    return (
      <div id="desk-wrapper" className="mlBench-content">
        <SpreadsheetCoreRecursiveClick
          spreadsheetdata={g}
          store={theStore}
          table={theTable}
        />
        <style>{`
        
        `}</style>
      </div>
    );
  }
}

export default Spreadsheet;
