//  seis copyright 2017-2019
//  Spiral.js
//  via apple-picker, mlBench, and danmckeown.info #5
import React, { Component } from "react";
import Headernav from "./Headernav";

const loki = require("lokijs");
const locatorScale = 10000000;

export default class Spiral extends Component {
  state = {
    note: 'default'
  }
  updateNote = (event) => {
    let capturedVal = event.target.value;
    this.setState({ note: capturedVal });
  }
  requestSaveNote = (event) => {
    this.saveNoteToDB(this.state.note);
  }
  saveNoteToDB(note) {
    let noteObj = Object.assign({}, {note: note, savedAt: Date.now()});
    this.saveObjectToDatabase(noteObj);
  }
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

      AccountsDB.loadDatabase({}, function() {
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
        // let serverObject = JSON.parse(newData);
        // //  serverObject = JSON.parse(serverObject);
        // console.log(serverObject);

        let dbObject = Object.assign(newData, {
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
  render() {
    return(
      <React.Fragment>
        <div id="spiralContainer">

          <header id="spiral-header">
              <h1 id="spiral-header--heading">
                🌀 Notes 
              </h1>
            </header>

          <main id="spiral-main">
            <textarea id="spiral-main--input" onChange={this.updateNote}>
            </textarea>
            <button id="spiral-main--button" onClick={this.requestSaveNote}>
              save note
            </button>
          </main>
        
          <footer id="spiralFooter">
            <br />
            <a href="https://pacificio.com">from pacificIO</a>
            <br />
          </footer>

          <Headernav />

        </div>
       
        <style jsx>{`
          header, footer, footer a {
            font-family: "Hack", "Fira Code", "Inconsolata", "Anonymous Pro", Menlo, monospace;
            color: black;
          }
          main#spiral-main {
            display: flex;
            flex-direction: column;
          }
          div#spiralContainer {
            background: yellow;
          }
          textarea#spiral-main--input {
            background: lightgreen;
            width: calc(88vw + 5px);
            height: calc(75vh + 10px);
            font-family: "Ubuntu Mono", "Fira Code", "Anonymous Pro", monospace;
            font-size: calc(2rem);
            line-height: 1.3;
          }
          button#spiral-main--button {
            background: white;
            height: calc(20px + 3vh);
            width: calc(40vw + 40px);
          }
        `}</style>
      </React.Fragment>
    )
  }
}
