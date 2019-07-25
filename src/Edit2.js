//  seis copyright 2017-2019
//  Edit.js
//  via mlBench & danmckeown.info
import React, { Component } from "react";
//  import { withRouter } from 'next/router';
import { Button, TextInput } from "grommet";

import Headernav from "./Headernav";
import Footernav from "./Footernav";

import reloadOnce from "./reloadOnce";

import postDataWildcard from "./postDataWildcard";

class Edit extends Component {
  state = {
    userObjectAsk: "_"
  };

  constructor(props) {
    super();

    this.handlecValueChange = this.handlecValueChange.bind(this);
  }

  handlecValueChange = event => {
    console.log(event.target.value);
    let capturedVal = event.target.value;
    this.setState({ userObjectAsk: capturedVal });
  };

  handlesubmit = event => {
    const { router } = this.props;
    console.log(router);
    console.log("about to update collection");
    console.log(this.props.store,
      this.props.table,
      this.props.tuple,
      this.props.val,
      this.props.objprop,
      this.state.userObjectAsk);
    let cont = this.letServerUpdate(
      this.props.store,
      this.props.table,
      this.props.tuple,
      this.props.val,
      this.props.objprop,
      this.state.userObjectAsk
    );
  };

  letServerUpdate(store, obj, tuple, objprop, objkey, newval) {
    console.log("running letServerUpdate");
    let apiUrlPrefix = "";
    let dest;

    dest =
      apiUrlPrefix +
      "/api/1/updatedata/db/" +
      store +
      "/object/" +
      obj +
      "/objprop/" +
      objprop +
      "/objkey/" +
      objkey +
      "/newval/" +
      newval +
      "/tuple/" +
      tuple;

    postDataWildcard(
      store,
      obj,
      tuple,
      objprop,
      objkey,
      newval
    );

    console.log("dest: " + dest);
  }

  componentDidMount(props) {
    const { router } = this.props;
    this.setState({ userObjectAsk: this.props.val });
  }

  goBack() {
    window.history.back();
  }

  render(props) {
    const { router } = this.props;
    const tuple = this.props.tuple;
    let val = this.props.val;
    let store = this.props.store;
    let table = this.props.table;
    let prop = this.props.objprop;

    return (
      <div id="editContainer" className="mlBench-content-wrappers">
        <button id="backButton" href="#" onClick={this.goBack}>
          ⬅️ back
        </button>

        {/* <Headernav /> */}

        {/* <h1 id="desk">
          apple-picker Object Prop Editor
          <span id="rollLink">
            {" "}
            <a href="#" onClick={reloadOnce}>
              reload()
            </a>
          </span>
        </h1> */}

        <section id="user-input">
          <TextInput
            id="crypto_output"
            onChange={this.handlecValueChange}
            value={this.state.userObjectAsk}
          />
          <br />
          <Button
            onClick={this.handlesubmit}
            id="lookupDB"
            label="update in DB"
          />
        </section>
        <div>
          <section id="propsInfo">
            <span>
              val: {val}
              <br />
              tuple: {tuple}
              <br />
              table: {table}
              <br />
              store: {store}
              <br />
              prop: {prop}
            </span>
          </section>
        </div>

        <hr id="editDivider" />

        <style global>{`
          h1#desk,
          aside {
            font-family: Futura, "Ubuntu", "Lucida Grande", "Roboto", Helvetica,
              sans-serif;
          }
          footer#deskFooter {
            margin-top: 2em;
            font-family: Ubuntu, Roboto, Helvetica, sans-serif;
          }
          section#user-input {
            margin-bottom: calc(3vh + 10px);
          }
          #lookupDB {
            margin-left: calc(1vh + 10px);
          }
          #results {
            font-family: "Inconsolata", "Anonymous Pro", "Hack", Menlo,
              monospace;
          }
          div#deskContainer {
            background: #f7f8f9;
          }
          section#propsInfo {
            font-family: "Roboto", "Ubuntu Sans", "Segoe UI", "Lucida Sans",
              Helvetica, sans-serif;
          }
        `}</style>
      </div>
    );
  }
}

export default Edit;
