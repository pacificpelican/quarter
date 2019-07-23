import React from "react";

export default function () {
  return (
    <div id="ABOUT">
      <h2>
        <a href="https://quarter.pacificio.com">Quarter</a>
      </h2>
      <h6>
        an accounting app for small business
      </h6>
      <section id="dan">
        created by <a href="http://danmckeown.info">Dan McKeown</a>, copyright 2019
      </section>
      <section id="beta">
        Currently this is pre-release software.  This app is being tested and developed and may change significantly both in API and design.  Not currently for use with production data.
      </section>
      <section id="coming">
        <b>Coming soon</b>: A dial-home feature to alert about updates, data export (CSV and/or Excel and/or PDF), API integration with finanical services, subscription upgrade model
        <br />
      </section>
      <br /><br />
      <style>{`
        img#dm {
          width: calc(100px + 25vw);
        }
        div#ABOUT {
          margin-left: calc(1vw + 5px);
        }
      `}</style>
    </div>
  )
}