//  seis copyright 2017-2019
//  Objectbrowser.js
//  via apple-picker, mlBench, and danmckeown.info #5
import React, { Component } from "react";
import { TextInput, Button, Pane } from "evergreen-ui";
import SpreadsheetObjectbrowser from "./SpreadsheetObjectbrowser";
import Headernav from "./Headernav";
import Errorboundary from "./Errorboundary";

import reloadOnce from "./reloadOnce";

import saveObjectToDatabase from "./saveobjecttodatabaseshallow";
import Footernav from "./Footernav";
import Textframe from "./textframe";

const loki = require("lokijs");
const locatorScale = 10000000;

class Objectbrowser extends Component {
  state = {
    userObjectAsk: "seis",
    dbdata: "-",
    dbdataArr: [],
    dbdataArrState: [],
    indexURL: "",
    lastHeader: [],
    dbName: "seisdb"
  };
  keyLibrary = new Set();
  lastOne = [];
  constructor() {
    super();

    this.handlecValueChange = this.handlecValueChange.bind(this);
    this.handleLookupButton = this.handleLookupButton.bind(this);
  }

  goBack() {
    window.history.back();
  }

  requestSaveToDatabase = () => {
    let filteredObject;

    filteredObject = this.state.dbdataArr;
    console.log(filteredObject.toString());
    const fObj = JSON.parse(filteredObject);
    saveObjectToDatabase(fObj, this.state.userObjectAsk, this.state.dbName);
  };

  saveObjectToDatabase = (
    newdata = "{data: 'none', savedAt: 'null'}",
    objectTo = "notes",
    db = "spiraldb"
  ) => {

    console.log("new data to be written");
    console.log(newdata);

    const AccountsDB = new loki(__dirname + "/db/" + db + ".json", {
      env: 'BROWSER'
    });

    const theParam = objectTo.toString();
    let newData = newdata;

    AccountsDB.loadDatabase({}, function () {
      let _collection = AccountsDB.getCollection(theParam);

      if (!_collection) {
        console.log(
          "Collection %s does not exist. Creating ... 🎮",
          theParam
        );
        _collection = AccountsDB.addCollection(theParam);
      } else {
        console.log("collection exists");
      }

      console.log("about to add tuple");
      console.log(newData);
      let serverObject = JSON.parse(newData);
      // //  serverObject = JSON.parse(serverObject);
      // console.log(serverObject);

      let dbObject = Object.assign(serverObject, {
        locator: Math.floor(Math.random() * locatorScale + 1),
        created_at_time: Date.now()
      });

      console.log("tuple to save");
      console.log(dbObject);

      _collection.insertOne(dbObject);

      console.log("saving to database: " + newData);
      AccountsDB.saveDatabase();

      let homeLink = "<a href='../../..'>Home</a>";
      console.log(Object.assign({}, { result: "record created" }));
    });
  }

  handlecValueChange(event) {
    let capturedVal = event.target.value;
    this.setState({ dbdataArr: capturedVal });
  }

  handleLookupButton(event) {
    let capturedVal = this.state.dbdataArr;
    this.setState({ dbdataArrState: capturedVal });
  }

  handleDBNameChange = (event) => {
    let capturedVal = event.target.value;
    this.setState({ dbName: capturedVal });
  }

  pickSeis = () => {
    this.setState({ userObjectAsk: "seis" });
  }

  handleTABLEValueChange = (event) => {
    let capturedVal = event.target.value;
    this.setState({ userObjectAsk: capturedVal });
  }

  componentDidMount(props) {  //  Auto-fill the input fields if props are provided to Objectbrowser
    console.log("running componentDidMount");
    if (this.props.dataArray) {
      let newObj = this.props.dataArray;
      this.setState({ dbdataArr: newObj });
      console.log("setting initial data");
    }
    if (this.props.dataTable) {
      let newObj = this.props.dataTable;
      this.setState({ userObjectAsk: newObj });
    }
    if (this.props.dataBase) {
      let newObj = this.props.dataBase;
      this.setState({ dbName: newObj });
    }
  }

  render() {
    console.log("keyLibrary: " + this.keyLibrary);

    return (
      <div id="deskContainer" className="mlBench-content-wrappers">
        <Textframe />
        <button id="backButton" href="#" onClick={this.goBack}>
          ⬅️ back
        </button>
        {/* <Headernav /> */}
        <h1 id="desk">
          mlBench Objectbrowser
          <span id="rollLink">
            {" "}
            <a href="#" onClick={reloadOnce}>
              reload()
            </a>
          </span>
        </h1>
        <section id="user-input">
          <span id="database">database: </span>
          <input
            type="string"
            id="obj_input_db"
            onChange={this.handleDBNameChange}
            value={this.state.dbName}
          />
          <br />
          <span id="database">table: </span>
          <input
            id="db_table"
            onChange={this.handleTABLEValueChange}
            value={this.state.userObjectAsk}
          />
          <br />
          <input
            type="object"
            id="obj_input"
            onChange={this.handlecValueChange}
            value={this.state.dbdataArr}
          />
          <br />
          <button onClick={this.handleLookupButton} id="lookupDB2" className="qw">
            enter your JSON
          </button>
        </section>
        <aside id="dbRequest">
          <button id="btn-save" onClick={this.requestSaveToDatabase} className="qw">
            Save to DB
          </button>
        </aside>
        <div id="objectCopy" className="dataReadout">
          <Pane>
            <details>
              <summary>object</summary>
              <p>{this.state.dbdataArrState}</p>
            </details>
          </Pane>
        </div>
        <Errorboundary>
          <SpreadsheetObjectbrowser dbdataArr={this.state.dbdataArrState} />
        </Errorboundary>
        <Footernav />
        <style>{`
          h1#desk {
            font-family: Futura, "Ubuntu", "Lucida Grande", "Roboto", Helvetica,
              sans-serif;
          }
          div#desk-wrapper.mlBench-content div#desk {
            width: 80vw;
            display: grid;
            grid-auto-columns: 75vw;
            grid-gap: 10px;
            grid-auto-rows: auto;
            background: azure;
          }
          section#datalibrary {
            display: flex;
            flex-flow: wrap;
            align-items: center;
          }
          span#database {
            font-family: Courier, sans-serif;
          }
          i.notColor {
            background: azure;
          }
          section#user-input, aside#dbRequest, Input {
            margin-top: calc(5px + 0.4vh);
            margin-bottom: calc(7px + 0.4vh);
          }
          input#obj_input_db, input#db_table {
            height: calc(1rem + 10px);
          }
          section#user-input {
            color: black !important;
          }
        `}</style>
      </div>
    );
  }
}

export default Objectbrowser;
