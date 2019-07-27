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
            You can record 12 different types of data:
          </p>
          <ul>

            <li>Expenses</li>

            <li>Revenues</li>

            <li>Clients</li>

            <li>Prospects</li>

            <li>Pitches</li>

            <li>Interactions</li>

            <li>Timesheet</li>

            <li>Tax</li>

            <li>A/P</li>

            <li>Miles</li>

            <li>A/R</li>

            <li>Invoices</li>

          </ul>

        </aside>
        <aside id="scoreboard__sidebar">
          <p>These types of data are related to each other in some ways--for example, you may want to know what client you are logging that time for--so the forms for creating them have some drop-downs to keep track of that kind of thing.</p>
          <p>And you can set your organization name on the Settings page: the org name is a global setting in the app.</p>
          <p>Each data type also has its own component for viewing the data.</p>
          <p>The app also has some tools for managing the data outside of the type-specific forms and viewing components.</p>
          <p>Objectbrowser is for viewing and saving data in JSON format.  The data is saved in a front-end databased in a series of collections based on each data type (for example expenses are stored in the `expenses` collection and A/R is stored in the `receivables` collection).  Since Objectbrowser saves to the same database as the form components, a properly formatted object saved there could become data in one of the display components.</p>
          <p>Viewdesk is a tool for looking at existing data, based on searching by database and collection name.  So this tool can be used to browse the data crated by the forms or other data crated by Objectbrowser.</p>
          <p>Edit is Viewdesk with an editing plugin included.  It allows specific values in the databsase to be edited based on tuple 'locator' and object data.</p>
          <p>Delete is Viewdesk with a deletion plugin included.  It allows deletion of an entire object (tuple) at a time based on 'locator'.</p>
          <p>For now all the components mount at the beginning and the tabs are pre-loaded.  This behavior may change over time so the data can be refreshed faster; for now, to see your new data you may have to push the refresh button.</p>
          
          <div id="psuhthebutton">
            <button id="splash-refresh-link" className="qw"><a onClick={reloadOnce} href="#">Refresh Data()</a></button>
          </div>
          <p>This is a <b>preview version</b> of Quarter.</p>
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
