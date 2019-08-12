import React, { Component } from "react";

//  revenant.js ReactJS 16.3+ component for apple-picker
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
  return dataset;
}

export default class Revenant extends Component {
  state = {
    Ok: true,
    amountdate: defaultDate,
    amount: "",
    desc: "",
    payer: "",
    notes: ``,
    ar: null,
    receivablesArray: [],
    invoicesArray: [],
    iState: null
  };

  constructor(props) {
    super(props);
    this.handleSubmitExpense = this.handleSubmitExpense.bind(this);
    this.updateAmount = this.updateAmount.bind(this);
    this.updateDate = this.updateDate.bind(this);
    this.updateDescription = this.updateDescription.bind(this);
    this.updatePayer = this.updatePayer.bind(this);
    this.updateNotes = this.updateNotes.bind(this);
    this.updateap = this.updateap.bind(this);
    this.updatei = this.updatei.bind(this);
  }

  handleSubmitExpense(event) {
    console.log(
      "Revenue data: " +
      this.state.amount +
      " date: " +
      this.state.amountdate +
      " description: " +
      this.state.desc +
      " payer: " +
      this.state.payer +
      " notes: " +
      this.state.notes
    );

    event.preventDefault();

    let dataObj = Object.assign({}, {
      amount: this.state.amount,
      date: this.state.amountdate,
      payer: this.state.payer,
      description: this.state.desc,
      notes: this.state.notes,
      org: this.state.org,
      accountsreceivableid: this.state.ar,
      invoiceID: this.state.iState,
      locator: Math.floor(Math.random() * locatorScale + 1)
    }); //  0 value

    saveobjecttodatabaseshallow([{...dataObj}], 'revenues', 'seisdb');

    let dest =
      "/api/1/addrevenue/amount/" +
      this.state.amount +
      "/date/" +
      this.state.amountdate +
      "/payer/" +
      this.state.payer +
      "/description/" +
      this.state.desc +
      "/notes/" +
      this.state.notes +
      "/org/" +
      this.state.org +
      /arid/ +
      this.state.ar +
      /invid/ +
      this.state.iState;

    console.log(dest);
  }

  updateAmount(event) {
    console.log("updated amount value: " + event.target.value);
    this.setState({ amount: event.target.value });
  }

  updateDate(event) {
    console.log("updated date value: " + event.target.value);
    this.setState({ amountdate: event.target.value });
  }

  updatePayer(event) {
    console.log("updated payer value: " + event.target.value);
    this.setState({ payer: event.target.value });
  }

  updateNotes(event) {
    console.log("updated notes value: " + event.target.value);
    this.setState({ notes: event.target.value });
  }

  updateDescription(event) {
    console.log("updated description value: " + event.target.value);
    this.setState({ desc: event.target.value });
  }

  updateap(event) {
    console.log("updated ap: " + event.target.value);
    this.setState({ ar: event.target.value });
  }

  updatei(event) {
    console.log("updated iState: " + event.target.value);
    this.setState({ iState: event.target.value });
  }

  noop() {
    // do nothing
  }

  doLookup(type= "invoices") {
    let dbResult = checkDB(type, 'seisdb');
    console.log('ran checkDB');
    console.log(dbResult);
    

    this.setState({ invoicesArray: dbResult.reverse() });

    return dbResult;
  }

  doLookup2(type= "receivables") {
    let dbResult = checkDB(type, 'seisdb');
    console.log('ran checkDB');
    console.log(dbResult);
    

    this.setState({ receivablesArray: dbResult.reverse() });

    return dbResult;
  }

  componentDidMount() {
    this.doLookup();
    this.doLookup2();
  }

  render() {
    return (
      <div id="picker">
        <div className="pear-content">
          <section id="snapshot">
            <Textframe notData="9" />
            <div className="apple-picker-header">apple-picker _ Revenue Entry </div>
            <h2 id="snapshot">Enter a Payment</h2>
            <form id="expense" onSubmit={this.handleSubmitExpense}>
              <section className="revenue-form">
                <span className="input-span">Amount: $</span>
                <input
                  required
                  id="input-amount"
                  value={this.state.amount}
                  onChange={this.updateAmount}
                />
              </section>
              <section className="revenue-form">
                <span className="input-span-date">Date: </span>
                <input
                  type="date"
                  id="input-date"
                  value={this.state.amountdate}
                  onChange={this.updateDate}
                />
              </section>
              <section className="revenue-form">
                <span className="input-span">Received From: </span>
                <input
                  required
                  id="payer-description"
                  value={this.state.payer}
                  onChange={this.updatePayer}
                />
              </section>
              <section className="revenue-form">
                <span className="input-span">Description: </span>
                <input
                  required
                  id="input-description"
                  value={this.state.desc}
                  onChange={this.updateDescription}
                />
              </section>
              <section className="revenue-form">
                <span className="input-span">Notes: </span>
                <input
                  required
                  id="input-notes"
                  value={this.state.notes}
                  onChange={this.updateNotes}
                />
              </section>

              <section className="revenue-form" id="dropdown">
                <span className="input-span">A/R:</span>
                <select value={this.state.ar} onChange={this.updateap}>
                  <option value={null}>none</option>
                  {this.state.receivablesArray.map(function (interVal) {
                    console.log(
                      "interVal.value.debtor: " + interVal.value.debtor
                    );
                    return (
                      <option value={interVal.value.locator} key={interVal.value.locator}>
                        {interVal.value.debtor} {interVal.value.date}
                      </option>
                    );
                  })}
                </select>
              </section>

              <section className="revenue-form" id="dropdown2">
                <span className="input-span">Invoice:</span>
                <select value={this.state.iState} onChange={this.updatei}>
                  <option value={null}>none</option>
                  {this.state.invoicesArray.map(function (interVal2) {
                    console.log(
                      "interVal2.value.debtor: " + interVal2.value.debtor
                    );
                    return (
                      <option value={interVal2.value.invoiceLocator} key={interVal2.value.locator}>
                        {interVal2.value.debtor} {interVal2.value.date}
                      </option>
                    );
                  })}
                </select>
              </section>

              <section className="revenue-form">
                <span className="input-span" />
                <input type="submit" value="add revenue" id="submit-expenses" />
              </section>
            </form>
          </section>
          <Orgname />
        </div>
        <style>{`
            div.pear-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            div.pear-content span {
              line-height: 1.5;
            }
            div.pear-content section#org {
              visibility: hidden;
            }
            div.pear-content section.revenue-form span.input-span, div.pear-content span.input-span-date {
              background-color: #eff4fc;
              display: inline-block;
              width: 135px;
            }
            div.pear-content section.revenue-form input, div.pear-content section.revenue-form select {
              margin-left: 12px;
            }
            `}</style>
      </div>
    );
  }
}
