import React from 'react';
import { Tabs, TabList, Tab, TabPanels, TabPanel } from "@reach/tabs";

import "./App.css";
import Objectbrowser from "./Objectbrowser";
import Spiral from "./Spiral";
import Desk from "./Desk";
import Spiralviewer from "./Spiralviewer";

function App() {
  return (
    <React.Fragment>
      <br />
      <Tabs>
        <TabList id="toplist">
          <Tab>Objectbrowser</Tab>
          <Tab>Spiral</Tab>
          <Tab>Desk</Tab>
          <Tab>Spiralviewer</Tab>
        </TabList>

        <TabPanels>
          <TabPanel>
            <Objectbrowser />
          </TabPanel>
          <TabPanel>
            <Spiral />
          </TabPanel>
          <TabPanel>
            <Desk />
          </TabPanel>
          <TabPanel>
            <Spiralviewer />
          </TabPanel>
        </TabPanels>
      </Tabs>
      <style jsx global>{`
          #toplist button {
            font-family: Futura, "Ubuntu", "Lucida Grande", "Roboto", Helvetica,
              sans-serif;
            background: #ddeaff;
            width: calc(9vw + 5px);
            padding-left: calc(3px + 1vw);
            padding-right: calc(1px + 1vw);
            padding-top: calc(1px + 0.8vw);
            padding-bottom: calc(1px + 0.6vw);
            margin-right: calc(1px + 1vw);
          }
        `}</style>
    </React.Fragment>
  );
}

export default App;
