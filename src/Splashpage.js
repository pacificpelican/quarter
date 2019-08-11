import React, { useState } from 'react';

import quarterLogo from "./quarter-logo-mini.png"

function reloadOnce() {
  console.log("about to reload");
  return window.location.reload();
  return false;
}

function Splash() {
  // Declare a new state variable, which we'll call "count"
  const [count, setCount] = useState(0);

  return (
    <div id="splashContainer">
      <section id="scoreboard">
        <aside id="scoreboard__about">
          <h2>Quarter</h2>
          <h5>is an Accounting App for Freelancers</h5>
          <h6>from <a href="https://pacificio.com">pacific IO</a></h6>
          <p>
            <img src={quarterLogo} id="qLogoImgSplash" alt="Quarter logo" />
          </p>
          <p id="quarterInfo">
            You can record 12 different types of data (name: type):
          </p>
          <ul>

            <li>Expenses: expenses</li>

            <li>Revenues: revenues</li>

            <li>Clients: clients</li>

            <li>Prospects: prospects</li>

            <li>Pitches: pitches</li>

            <li>Interactions: interactions</li>

            <li>Hours: timesheet</li>

            <li>Tax: taxes</li>

            <li>A/P: payables</li>

            <li>Miles: miles</li>

            <li>A/R: receivables</li>

            <li>Invoices: invoices</li>

          </ul>

        </aside>
        <aside id="scoreboard__sidebar">
          <p>The 12 data types each have their own form page (🖊️).  The types are related to each other in some ways--for example, you may want to know what client you are logging that time for--so the forms for creating them have some drop-downs to keep track of that kind of thing.</p>
          <p>And you can set your organization name on the Settings page: the org name is a global setting in the app.</p>
          <p>Each data type also has its own component for viewing the data (📊).</p>
          <p>The app also has some tools for managing the data outside of the type-specific forms and viewing components.</p>
          <p>Objectbrowser is for viewing and saving data in JSON format.  The data is saved in a front-end database (`seisdb` is the default) in a series of collections based on each data type (for example expenses are stored in the `expenses` collection and A/R is stored in the `receivables` collection).  Since Objectbrowser saves to the same database as the form components, a properly formatted object saved there could become data in one of the display components.</p>
          <p>Viewdesk is a tool for looking at existing data, based on searching by database and collection name.  So this tool can be used to browse the data created by the forms or other data created by Objectbrowser.</p>
          <p>Edit is Viewdesk with an editing plugin included.  It allows specific values in the databsase to be edited based on the tuple's 'locator' (ID field) and object data.</p>
          <p>Delete is Viewdesk with a deletion plugin included.  It allows deletion of an entire object (tuple) at a time based on the locator property.</p>
          <p>For now all the components mount at the beginning and the tabs are pre-loaded.  This behavior may change over time so the data can be refreshed faster; for now, to see your new data you may have to push the refresh button.</p>
          
          <div id="psuhthebutton">
          <a onClick={reloadOnce} href="#"><button id="splash-refresh-link" className="qw">Refresh Data</button></a>
          </div>
          <p>This is a <b>preview version</b> of Quarter (v0.11).</p>
        </aside>
      </section>
      <style>
        {`
        section#scoreboard {
          display: flex;
        }
        section#scoreboard aside {
          padding-left: calc(1vw + 5pt);
          margin-left: calc(1vw + 5pt);
          margin-right: calc(0.31vw + 5pt);
        }
        `}
      </style>
    </div>
  );
}

export default Splash;
