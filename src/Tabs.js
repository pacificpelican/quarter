import React from 'react';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "@reach/tabs";

import "./App.css";

import Createform from "./Expenseform";
import Expenses from "./Expensechart";
import Revenueform from "./Revenueform";
import Revenuechart from "./Revenuechart";
import Clientsform from "./Clientsform";
import Clientschart from "./Clientschart";
import Prospectsform from "./Prospectsform";
import Prospectschart from "./Prospectschart";
import Pitchform from "./Pitchesform";
import Pitchchart from "./Pitcheschart";
import Interactionsform from "./Interactionsform";
import Interactionschart from "./Interactionschart";
import Timeform from "./Timeform";
import Timechart from "./Timechart";
import Taxform from "./Taxesform";
import Taxchart from "./Taxeschart";
import Accountspayableform from "./Accountspayableform";
import Accountspayablechart from "./Accountspayablechart";
import Milesform from "./Carform";
import Mileschart from "./Mileschart";
import Accountsreceivableform from "./Accountsreceivableform";
import Accountsreceivablechart from "./Accountsreceivablechart";
import Invoiceform from "./Invoiceform";
import Invoicechart from "./Invoicechart";
import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Edit from "./Edit";
import Delete from "./Delete";
import Settings from "./Settings";
import DeskDelete from "./DeskDelete";
import DeskEdit from "./DeskEdit";
import Notepad from "./notepad";
import Front from "./Splashpage";
import Scorecard from "./Scorecard";

function Tabspage() {
  return (
    <React.Fragment>
      <br />
      <Tabs>
        <TabList id="toplist">
          <Tab>Front</Tab>
          <Tab>Objectbrowser</Tab>
          <Tab>Viewdesk</Tab>
          <Tab>Edit</Tab>
          <Tab>Delete</Tab>
          <Tab>Notepad</Tab>
          <Tab>Scorecard</Tab>
          <Tab>Settings</Tab>
          <Tab>Expense 🖊️</Tab>
          <Tab>Expenses 📊</Tab>
          <Tab>Revenue 🖊️</Tab>
          <Tab>Revenues 📊</Tab>
          <Tab>Clients 🖊️</Tab>
          <Tab>Clients 📊</Tab>
          <Tab>Prospects 🖊️</Tab>
          <Tab>Prospects 📊</Tab>
          <Tab>Pitches 🖊️</Tab>
          <Tab>Pitches 📊</Tab>
          <Tab>Interactions 🖊️</Tab>
          <Tab>Interactions 📊</Tab>
          <Tab>Timesheet 🖊️</Tab>
          <Tab>Timesheet 📊</Tab>
          <Tab>Tax 🖊️</Tab>
          <Tab>Tax 📊</Tab>
          <Tab>A/P 🖊️</Tab>
          <Tab>A/P 📊</Tab>
          <Tab>Miles 🖊️</Tab>
          <Tab>Miles 📊</Tab>
          <Tab>A/R 🖊️</Tab>
          <Tab>A/R 📊</Tab>
          <Tab>Invoices 🖊️</Tab>
          <Tab>Invoices 📊</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Front />
          </TabPanel>
          <TabPanel>
            <Objectbrowser />
          </TabPanel>
          <TabPanel>
            <Desk />
          </TabPanel>
          <TabPanel>
            <DeskEdit />
          </TabPanel>
          <TabPanel>
            <DeskDelete />
          </TabPanel>
          <TabPanel>
            <Notepad />
          </TabPanel>
          <TabPanel>
            <Scorecard />
          </TabPanel>
          <TabPanel>
            <Settings />
          </TabPanel>
          <TabPanel>
            <Createform />
          </TabPanel>
          <TabPanel>
            <Expenses />
          </TabPanel>
          <TabPanel>
            <Revenueform />
          </TabPanel>
          <TabPanel>
            <Revenuechart />
          </TabPanel>
          <TabPanel>
            <Clientsform />
          </TabPanel>
          <TabPanel>
            <Clientschart />
          </TabPanel>
          <TabPanel>
            <Prospectsform />
          </TabPanel>
          <TabPanel>
            <Prospectschart />
          </TabPanel>
          <TabPanel>
            <Pitchform />
          </TabPanel>
          <TabPanel>
            <Pitchchart />
          </TabPanel>
          <TabPanel>
            <Interactionsform />
          </TabPanel>
          <TabPanel>
            <Interactionschart />
          </TabPanel>
          <TabPanel>
            <Timeform />
          </TabPanel>
          <TabPanel>
            <Timechart />
          </TabPanel>
          <TabPanel>
            <Taxform />
          </TabPanel>
          <TabPanel>
            <Taxchart />
          </TabPanel>
          <TabPanel>
            <Accountspayableform />
          </TabPanel>
          <TabPanel>
            <Accountspayablechart />
          </TabPanel>
          <TabPanel>
            <Milesform />
          </TabPanel>
          <TabPanel>
            <Mileschart />
          </TabPanel>
          <TabPanel>
            <Accountsreceivableform />
          </TabPanel>
          <TabPanel>
            <Accountsreceivablechart />
          </TabPanel>
          <TabPanel>
            <Invoiceform />
          </TabPanel>
          <TabPanel>
            <Invoicechart />
          </TabPanel>
        </TabPanels>
      </Tabs>
      <style global>{`
          #toplist button {
            font-family: Futura, "Ubuntu", "Lucida Grande", "Roboto", Helvetica,
              sans-serif;
            background: #ddeaff;
            width: calc(9vw + 5px);
            padding-left: calc(1px + 0.4vw);
            padding-right: calc(1px + 0.4vw);
            padding-top: calc(0.4pt + 0.04vw);
            padding-bottom: calc(0.4pt + 0.04vw);
            margin-right: calc(1px + 1vw);
            margin-left: calc(1px + 1vw);
          
            margin-bottom: calc(1px + 1vw);
          }
        `}</style>
    </React.Fragment>
  );
}

export default Tabspage;
