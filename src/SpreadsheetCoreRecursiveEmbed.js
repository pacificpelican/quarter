//  seis SpreadsheetCoreRecursiveClick copyright 2017-2018
//  SpreadsheetCoreRecursiveClick.js
//  mlBench & danmckeown.info
import React, { Component } from "react";

//  import { Link } from "react-router-dom";

import Delete from "./Delete2";

let lastkey = null;

class SpreadsheetCoreRecursiveClick extends Component {
  table = null;

  constructor() {
    super();
  }

  delete(event) {
    console.log(event);
  }

  render(props) {
    let theStore = this.props.store;
    let theTable = this.props.table;

    console.log("this.props.spreadsheetdata");
    console.log(this.props.spreadsheetdata);

    var g = [{}];
    if (this.props.spreadsheetdata === null) {
      //  do nothing
    }
    else {
      if (this.props.spreadsheetdata[0] !== undefined) {
        g = [{}, ...this.props.spreadsheetdata];
      } else {
        g = [this.props.spreadsheetdata];
      }
    }

    return (
      <div id="desk" className="mlBench-content">
        <section className="keylibrary">
          {g.map(function (interVal) {
            let valArr = Object.keys(interVal);

            let retSet = [];

            for (let i = 0; i < valArr.length; i++) {
              if (typeof valArr[i] === "object") {
                //         do nothing
              } else {
                retSet.push(
                  <span key={valArr[i]} className="valHeaderRow">
                    {valArr[i] + " "}
                  </span>
                );
              }
            }
          })}
        </section>
        <section className="datalibrary">
          {g.map(function (interVal) {
            let keyArr = Object.keys(interVal);
            let valArr = Object.values(interVal);

            let retSet = [];

            let prevKey = '';

            for (let i = 0; i < keyArr.length; i++) {
              if (keyArr[i] === "locator") {
                lastkey = valArr[i];
              }
              if (typeof keyArr[i] === "object") {
                //  do nothing
              } else {
                retSet.push(
                  <span key={keyArr[i]} className="valHeaderRow">
                    {keyArr[i] + " "}
                  </span>
                );
              }
              if (i === keyArr.length - 1) {
                retSet.push(<div key={i + keyArr[i] + valArr[i] + `header`} className="endDividerHead" />);
              }
            }

            for (let i = 0; i < valArr.length; i++) {
              if (typeof valArr[i] === "object") {
                retSet.push(
                  <span key={valArr[i]} className="valSheetRow">
                    <SpreadsheetCoreRecursiveClick
                      spreadsheetdata={valArr[i]}
                      table={theTable}
                      store={theStore}
                    />
                  </span>
                );
              } else {
                console.log('last key: ' + lastkey);
                console.log('prevKey: ' + prevKey);
                if ((lastkey !== prevKey) && (lastkey !== '') && (lastkey !== null)) {
                  retSet.push(
                    <span key={valArr[i]} className="valSheetRow">
                      <a
                        href={`/Edit/${lastkey}/${valArr[i]}/${theStore}/${theTable}/${keyArr[i]}`}
                      >
                        {valArr[i] + " "}
                      </a>{" "}
                      {/* <Link
                        href={{
                          pathname: "/View",
                          query: {
                            tuple: lastkey,
                            store: theStore,
                            table: theTable
                          }
                        }}
                      >
                        <a>🏤</a>
                      </Link>{" "} */}
                      {/* <a
                        href={`/Delete/${lastkey}/${valArr[i]}/${theStore}/${theTable}/${keyArr[i]}`}
                      >
                        ❌
                      </a> */}
                      {/* <span href="#" onClick={this.delete}></span> */}
                      {/* <Link to={`/Delete/${lastkey}/${valArr[i]}/${theStore}/${theTable}/${keyArr[i]}`}>❌</Link> */}
                      
                      <Delete tuple={lastkey} table={theTable} store={theStore} />
                    </span>
                  );
                }
                prevKey = lastkey;
              }
              if (i === keyArr.length - 1) {
                retSet.push(<div key={i + keyArr[i] + valArr[i] + `valz`} className="endDivider" />);
              }
            }

            return [...retSet];
          })}
        </section>
        <style>{`
          .spread {
            font-family: "Ubuntu Mono", "Inconsolata", "Hack", "Fira Code",
              Menlo, monospace;
          }
          .keylibrary {
            display: flex;
            flex-direction: row;
          }
          span.valHeaderRow {
            background-color: lightblue;
            line-height: 2.7;
            text-align: left;
            padding-right: calc(1rem + 2.1vw);
          }
          span.valSheetRow {
            background-color: lightgray;
            line-height: 2.7;
            text-align: left;
            padding-right: calc(1rem);
          }
          span.valSheetRow a {
            text-decoration: none;
            color: black;
          }
          section.endDividerHead {
            margin-bottom: calc(3vh + 10px);
          }
        `}</style>
      </div>
    );
  }
}

export default SpreadsheetCoreRecursiveClick;
