import React, { Component } from "react";

import Invoiceprintout from "./Invoiceprintout";

//  Invoiceprintoutwrapper.js
//  by Dan McKeown http://danmckeown.info copyright 2018

export default class Invoicechart extends Component {

  componentDidMount() {
    console.log("this.props.invoicetracker " + this.props.invoicetracker);
  }

  render(props) {
    return (
      <div id="basicComponentDiv">
       
        <div id="invoice">
          <Invoiceprintout invoicetracker={this.props.invoicetracker} />
        </div>
       
        <style global>{`
           
            `}</style>
      </div>
    );
  }
}
