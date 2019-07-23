import React, { Component } from "react";
import Link from "next/link";

//  invoicer.js ReactJS 16.3+ component for apple-picker
//  by Dan McKeown http://danmckeown.info copyright 2018

import Textframe from "./textframe";

import convertDate from "./convert-date";

import Orgname from "./Orgname";

import saveobjecttodatabaseshallow from "./saveobjecttodatabaseshallow";
import checkDB from "./rundblookup";

const defaultDate = convertDate();

const locatorScale = 10000000;

const getDOMtext = function(inpSel="span#orgName") {
  let elem = document.querySelector(inpSel);
  let dataset = elem.textContent;

  return dataset;
}

export default class Invoicer extends Component {
  state = { Ok: true, amountdate: defaultDate, amount: '', desc: '', payee: '', notes: '', receivablesArray: [], arid: 0 };

  constructor(props) {
    super(props);
    this.handleSubmitExpense = this.handleSubmitExpense.bind(this);
    this.updateAmount = this.updateAmount.bind(this);
    this.updateDate = this.updateDate.bind(this);
    this.updateDescription = this.updateDescription.bind(this);
    this.updatePayee = this.updatePayee.bind(this);
    this.updateNotes = this.updateNotes.bind(this);
    this.updatear = this.updatear.bind(this);
  }

  handleSubmitExpense(event) {
    console.log('Receivable data: ' + this.state.amount + " date: " + this.state.amountdate + " description: " + this.state.desc + " payee: " + this.state.payee + " notes: " + this.state.notes);
    event.preventDefault();

    let dataObj = Object.assign({}, {
      amount: this.state.amount,
      date: this.state.amountdate,
      debtor: this.state.payee,
      description: this.state.desc,
      notes: this.state.notes,
      org: this.state.org,
      clientID: this.state.prospect,
      accountsreceivableid: this.state.arid,
      invoiceLocator: Math.floor(Math.random() * locatorScale + 1),
      locator: Math.floor(Math.random() * locatorScale + 1)
    }); //  0 value

    saveobjecttodatabaseshallow([{...dataObj}], 'invoices', 'seisdb');
  }

  updateAmount(event) {
    console.log("updated amount value: " + event.target.value)
    this.setState({ amount: event.target.value });
  }

  updateDate(event) {
    console.log("updated date value: " + event.target.value)
    this.setState({ amountdate: event.target.value });
  }

  updatePayee(event) {
    console.log("updated payee value: " + event.target.value)
    this.setState({ payee: event.target.value });
  }

  updateNotes(event) {
    console.log("updated notes value: " + event.target.value)
    this.setState({ notes: event.target.value });
  }

  updateDescription(event) {
    console.log("updated description value: " + event.target.value)
    this.setState({ desc: event.target.value });
  }

  updatear(event) {
    console.log("updated ap: " + event.target.value)
    this.setState({ arid: event.target.value });
  }

  noop() {
    // do nothing
  }

  doLookup(type= "receivables") {
    let dbResult = checkDB(type, 'seisdb');
    console.log('ran checkDB');
    console.log(dbResult);
    

    this.setState({ receivablesArray: dbResult.reverse() });

    return dbResult;
  }

  componentDidMount() {
    this.doLookup();
    this.setState({ org: getDOMtext() });
  }

  render() {
    return (
      <div id="picker">
        <div className="pear-content">
          <section id="snapshot">
            <Textframe notData="9"></Textframe>
            <div className="apple-picker-header">apple-picker _ Invoice Entry </div>
            <h2 id="snapshot">Enter an Invoice</h2>
            <form id="expense" onSubmit={this.handleSubmitExpense}>
              <section className="expense-form"><span className="input-span">Amount: $</span><input required id="input-amount" value={this.state.amount} onChange={this.updateAmount} /></section>
              <section className="expense-form"><span className="input-span">Date: </span><input type="date" id="input-date" value={this.state.amountdate} onChange={this.updateDate} /></section>
              <section className="expense-form"><span className="input-span">Debtor: </span><input required id="payee-description" value={this.state.payee} onChange={this.updatePayee} /></section>
              <section className="expense-form"><span className="input-span">Description: </span><input required id="input-description" value={this.state.desc} onChange={this.updateDescription} /></section>
              <section className="expense-form"><span className="input-span">Notes: </span><input required id="input-notes" value={this.state.notes} onChange={this.updateNotes} /></section>
              <section className="revenue-form" id="dropdown">
                <span className="input-span">A/R:</span>
                  <select value={this.state.arid} onChange={this.updatear}><option value={null}>none</option>
                    {this.state.receivablesArray.map(function (interVal) {
                      console.log("interVal.value[0].debtor: " + interVal.value[0].debtor);
                      console.log("interVal.value[0].locator: " + interVal.value[0].locator);
                      return <option value={interVal.value[0].locator}>{interVal.value[0].debtor} {interVal.value[0].date}</option>
                    })}
                  </select>
                
              </section>
              <section className="expense-form"><span className="input-span"></span><input type="submit" value="add invoice" id="submit-expenses" /></section>
            </form>
          </section>
          <Orgname />
        </div>
        <style>{`
            div.pear-content {
                font-family: "Hack", "Fira Code", "Menlo", monospace;
            }
            span {
              line-height: 1.5;
            }
            section#org {
              visibility: hidden;
            }
            section.expense-form span.input-span {
              background-color: #eff4fc;
              display: inline-block;
              width: 135px;
            }
            section.expense-form input,
            section.expense-form select {
              margin-left: 12px;
            }
            `}</style>
      </div>
    );
  }
}
