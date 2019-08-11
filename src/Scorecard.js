import React, { useEffect, useState } from "react";

import runDbLookup from "./rundblookup";

import Textframe from "./textframe";
import Orgname from "./Orgname";

import ReactJson from "react-json-view";


let expenseTotal = 0;
let revenueTotal = 0;
let payablesTotal = 0;
let receivablesTotal = 0;
let milesTotal = 0;
let hoursTotal = 0;

let expenseArrayObject = [];

export default function Scorecard() {

  const [expense, setExpense] = useState(0);
  const [expenseArray, setExpenseArray] = useState([]);
  const [revenue, setRevenue] = useState([]);
  const [payables, setPayables] = useState([]);
  const [receivables, setReceivables] = useState([]);

  const [hours, setHours] = useState(0);
  const [miles, setMiles] = useState(0);
  const [clients, setClients] = useState([]);
  const [interactions, setInteractions] = useState([]);
  const [prospects, setProspects] = useState([]);
  const [pitches, setPitches] = useState([]);

  const [kitchensink, setKitchensink] = useState([]);

  function getTotalExpenses(myReturn) {
    let expT = expenseTotal;
    expenseArrayObject = myReturn;
    myReturn.map(function (interVal) {
      console.log(
        "interVal.value.amount: " + interVal.value.amount
      );
      // //milesArray.push(Number(interVal.value.amount));
      console.log("adding to expenseTotal: " + interVal.value.amount);
      expT = Number(expT) + Number(interVal.value.amount);
    })
    console.log('returning expenseTotal: ' + expT);
    //  setCount(Number(expT));
    setExpenseArray(myReturn);
    return expT;
  }

  function getTotalRevenues(myReturn) {
    let expT = 0;
    myReturn.map(function (interVal) {
      console.log(
        "interVal.value.amount: " + interVal.value.amount
      );
      // //milesArray.push(Number(interVal.value.amount));
      console.log("adding to revenueTotal: " + interVal.value.amount);
      expT = Number(expT) + Number(interVal.value.amount);
    })
    console.log('returning revenueTotal: ' + expT);
    //  setCount(Number(expT));
    return expT;
  }

  function getTotalPayables(myReturn) {
    let expT = 0;
    myReturn.map(function (interVal) {
      console.log("adding to payablessTotal: " + interVal.value.amount);
      expT = Number(expT) + Number(interVal.value.amount);
    })
    return expT;
  }

  function getTotalReceivables(myReturn) {
    let expT = 0;
    myReturn.map(function (interVal) {
      console.log("adding to receivablesTotal: " + interVal.value.amount);
      expT = Number(expT) + Number(interVal.value.amount);
    })
    return expT;
  }

  function getTotalMiles(myReturn) {
    let expT = 0;
    myReturn.map(function (interVal) {
      console.log("adding to milesTotal: " + interVal.value.miles);
      expT = Number(expT) + Number(interVal.value.miles);
    })
    return expT;
  }

  function getTotalHours(myReturn) {
    let expT = 0;
    myReturn.map(function (interVal) {
      console.log("adding to hoursTotal: " + interVal.value.timeWorked);
      expT = Number(expT) + Number(interVal.value.timeWorked);
    })
    return expT;
  }

  useEffect(() => {
    let expensesArray = runDbLookup('expenses', 'seisdb');
    expenseTotal = getTotalExpenses(expensesArray);
    setExpense(Number(expenseTotal));
  //  setExpenseArray(expenseArray);
    expenseArrayObject = expenseArray;

    let revenuesArray = runDbLookup('revenues', 'seisdb');
    revenueTotal = getTotalRevenues(revenuesArray);
    console.log("setting revenue at " + revenueTotal);
    setRevenue(Number(revenueTotal));

    // console.log(expensesArray);

    let payablesArray = runDbLookup('payables', 'seisdb');
    payablesTotal = getTotalPayables(payablesArray);
    setPayables(Number(payablesTotal));

    let receivablesArray = runDbLookup('receivables', 'seisdb');
    receivablesTotal = getTotalReceivables(receivablesArray);
    setReceivables(Number(receivablesTotal));

    let milesArray = runDbLookup('miles', 'seisdb');
    milesTotal = getTotalMiles(milesArray);
    setMiles(Number(milesTotal));

    let hoursArray = runDbLookup('timesheet', 'seisdb');
    hoursTotal = getTotalHours(hoursArray);
    setHours(Number(hoursTotal));

    let clientsArray = runDbLookup('clients', 'seisdb');
    // hoursTotal = getTotalHours(hoursArray);
    // setHours(Number(hoursTotal));
    setClients(clientsArray);

    let interactionsArray = runDbLookup('interactions', 'seisdb');
    setInteractions(interactionsArray);

    let prospectsArray = runDbLookup('prospects', 'seisdb');
    setProspects(prospectsArray);

    let PitchesArray = runDbLookup('pitches', 'seisdb');
    setPitches(PitchesArray);

    let invoicesArray = runDbLookup('invoices', 'seisdb');

    let taxArray = runDbLookup('taxes', 'seisdb');

    let sink = { "expenses": expensesArray, "revenues": revenuesArray, "receivables": receivablesArray, "payables": payablesArray, "hours": hoursArray, "miles": milesArray, "clients": clientsArray, "interactions": interactionsArray, "prospects": prospectsArray, "pitches": PitchesArray, "invoices": invoicesArray, "tax": taxArray };
    setKitchensink(sink);

  }, [])

  console.log('expenseArray');
  console.log(expenseArray);
  return (
    <React.Fragment>
      <Textframe />

      <div id="Scorecard">
        <h4>Overall Totals</h4>
        <ul id="totalsIncome">
        <li className="totalsList"><span id="expensesTotal">All Data:</span>
            <article>
              <ReactJson src={kitchensink} />
            </article></li>
          <li className="totalsList"><span id="revenuesTotal">Revenue total: {revenue}</span>

          </li>
          <li className="totalsList"><span id="expensesTotal">Expenses total: {expense}</span>
            {/* <article>
              <ReactJson src={expenseArray} />
            </article> */}
          </li>
          <li className="totalsList"><span className="totalTotal" id="expensesTotal">Unadjusted Income: {Number(revenue - expense)}</span></li>
        </ul>
        {/* <ul id="totalsCredits">
          <li className="totalsList"><span id="receivablesTotal">Receivables: {receivables}</span></li>
          <li className="totalsList"><span id="payablesTotal">Payables: {payables}</span></li>
          <li className="totalsList"><span className="totalTotal">Unadjusted Debt: {Number(payables - receivables)}</span></li>
        </ul>
        <ul id="totalsTracking">
          <li className="totalsList"><span id="hoursTotal">Hours: {hours}</span></li>
          <li className="totalsList"><span id="milesTotal">Miles: {miles}</span></li>
        </ul> */}
        <style>
          {`
          div#Scorecard {
            padding-left: calc(2vw + 5px);
          }
          span.totalTotal {
            font-style: italic;
          } 
        `}
        </style>
      </div>
      <Orgname />
    </React.Fragment>
  )
}
