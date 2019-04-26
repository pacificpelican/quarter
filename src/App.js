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
        <TabList>
          <Tab>Onjectbrowser</Tab>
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

    </React.Fragment>
  );
}

export default App;
