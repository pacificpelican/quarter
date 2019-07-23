import React, { Component } from "react";

//  miler.js starter ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Textframe from "./textframe";

import convertDate from "./convert-date";

import Orgname from "./Orgname";

import saveobjecttodatabaseshallow from "./saveobjecttodatabaseshallow";
import checkDB from "./rundblookup";

const defaultDate = convertDate();

const locatorScale = 10000000;

const getDOMtext = function (inpSel = "span#orgName") {
  let elem = document.querySelector(inpSel);
  let dataset = elem.textContent;
  // alert(dataset);
  return dataset;
}

export default class Miler extends Component {
  state = { Ok: true, amountdate: '', amount: '', desc: '', payer: '', notes: null, dest: '', emb: '', roundTrip: true, org: 'null', ar: '0', receivablesArray: [] };

  constructor(props) {
    super(props);
    this.handleSubmitMilage = this.handleSubmitMilage.bind(this);
    this.updateAmount = this.updateAmount.bind(this);                // utilized in Miler
    this.updateDate = this.updateDate.bind(this);                     // utilized in Miler
    this.updateDescription = this.updateDescription.bind(this);       // utilized in Miler
    this.updateDest = this.updateDest.bind(this);                     // utilized in Miler
    this.updateEmb = this.updateEmb.bind(this);                      // utilized in Miler
    this.updateRound = this.updateRound.bind(this);                      // utilized in Miler
    this.updateap = this.updateap.bind(this);
  }

  handleSubmitMilage(event) {

    console.log('Milage data: ' + this.state.amount + " date: " + this.state.amountdate + " description: " + this.state.desc + " destination: " + this.state.dest);

    event.preventDefault();

    // _collection.insertOne({
    //   miles: ctx.params.total,
    //   date: ctx.params.paydate,
    //   destination: ctx.params.dest,
    //   embarkment: ctx.params.emb,
    //   roundtrip: ctx.params.round,
    //   description: ctx.params.desc,
    //   notes: ctx.params.notes,
    //   org: ctx.params.org,
    //   clientID: ctx.params.cid,
    //   locator: Math.floor(Math.random() * locatorScale + 1)
    // });

    let dataObj = Object.assign({}, {
      date: this.state.amountdate,
      destination: this.state.dest,
      description: this.state.desc,
      miles: this.state.amount,
      embarkment: this.state.emb,
      roundtrip: this.state.roundTrip,
      clientID: this.state.clientID,
      notes: this.state.notes,
      org: this.state.org,
      locator: Math.floor(Math.random() * locatorScale + 1)
    }); //  0 value

    saveobjecttodatabaseshallow([{...dataObj}], 'miles', 'seisdb');

    // let dest = "/api/1/addmiles/amount/" + this.state.amount + "/date/" + this.state.amountdate + "/destination/" + this.state.dest + "/embarkment/" + this.state.emb + "/description/" + this.state.desc + "/roundtrip/" + this.state.round + "/notes/" + this.state.notes + "/org/" + this.state.org + "/clientid/" + this.state.ar;
    // let that = this;

    // fetch(dest, { method: 'post' })
    //   .then(function (response) {
    //     if (response.ok) {
    //       console.log("response ok");
    //       return response.json();
    //     }
    //     throw new Error("Network did not respond.");
    //     return response.blob();
    //   })
    //   .then(function (myReturn) {
    //     console.log(myReturn);
    //   });
  }
  updateAmount(event) {
    console.log("updated amount value: " + event.target.value)
    this.setState({ amount: event.target.value });
  }
  updateDate(event) {
    console.log("updated date value: " + event.target.value)
    this.setState({ amountdate: event.target.value });
  }
  updateDescription(event) {
    console.log("updated description value: " + event.target.value)
    this.setState({ desc: event.target.value });
  }
  updateDest(event) {
    console.log("updated destination value: " + event.target.value)
    this.setState({ dest: event.target.value });
  }
  updateEmb(event) {
    console.log("updated embarkment point value: " + event.target.value)
    this.setState({ emb: event.target.value });
  }
  updateRound(event) {
    console.log("updated roundtrip value: " + event.target.value)
    this.setState({ roundTrip: event.target.value });
  }

  updateap(event) {
    console.log("updated ap: " + event.target.value)
    this.setState({ ar: event.target.value });
  }

  doLookup(type= "clients") {
    let dbResult = checkDB(type, 'seisdb');
    console.log('ran checkDB');
    console.log(dbResult);
    

    this.setState({ receivablesArray: dbResult.reverse() });

    return dbResult;
  }

  componentDidMount() {
    this.doLookup();
  }

  render() {
    return (
      <div id="picker">
        <div className="pear-content">
          <section id="snapshot">
            <Textframe notData="9"></Textframe>
            <div className="apple-picker-content">apple-picker _ Car Trip Entry </div>
            <h2 id="snapshot">Enter a Milage Estimate</h2>
            <form id="expense" onSubmit={this.handleSubmitMilage}>
              <section className="milage-form"><span className="input-span">Miles: </span><input required id="input-amount" value={this.state.amount} onChange={this.updateAmount} /></section>
              <section className="milage-form"><span className="input-span">Date: </span><input type="date" id="input-date" value={this.state.amountdate} onChange={this.updateDate} /></section>
              {/* <section className="milage-form"><span className="input-span">Date: </span><input id="input-date" value={this.state.amountdate} onChange={this.updateDate} /></section> */}
              <section className="milage-form"><span className="input-span">Destination: </span><input required id="input-description" value={this.state.dest} onChange={this.updateDest} /></section>
              <section className="milage-form"><span className="input-span">Embarkment Point: </span><input required id="input-description" value={this.state.emb} onChange={this.updateEmb} /></section>
              {/* <section className="milage-form"><span className="input-span">Round Trip?: </span><input type="radio" id="radioButton-roundTrip" value={this.state.roundTrip} onChange={this.updateRound} /></section> */}
              <section className="milage-form"><span className="input-span">Description: </span><input required id="input-description" value={this.state.desc} onChange={this.updateDescription} /></section>
              <section className="expense-form" id="dropdown">
                <span className="input-span">Client:</span>
                  <select value={this.state.ar} onChange={this.updateap}><option value={null}>none</option>
                    {this.state.receivablesArray.map(function (interVal) {
                      console.log("interVal.value[0].client: " + interVal.value[0].client);
                      return <option value={interVal.value[0].locator}>{interVal.value[0].client} {interVal.value[0].date}</option>
                    })}
                  </select>
                
              </section>
              <section className="milage-form"><span className="input-span"></span><input type="submit" value="add miles" id="submit-miles" /></section>
            </form>
          </section>
          <Orgname />
        </div>
        <style>
          {`
            div.pear-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            section.milage-form span.input-span {
              background-color: #eff4fc;
              display: inline-block;
              width: 135px;
            }
            section.milage-form input,
            section.milage-form select {
              margin-left: 12px;
            }
            `}
        </style>
      </div>
    );
  }
}
