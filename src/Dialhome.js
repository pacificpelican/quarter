import React, { useEffect, useState } from "react";

const sanityClient = require("@sanity/client");
//import sanityClient from "@sanity/client";
const client = sanityClient({
  projectId: 'gm9k0xas',
  dataset: 'production',
  useCdn: false // `false` if you want to ensure fresh data
})

export default function Dialhome() {

  const [message, setMessage] = useState(``);

  useEffect(() => {
    client.getDocument('f7b64ef8-ade5-406f-831f-94bcaf043ab3').then(bike => {
      console.log(`${bike.message}`);
      setMessage(bike.message);
    })
  }, [])

  return (
    <React.Fragment>
      <aside id="oldNews">
        <span id="current">current version: 0.11.1</span>
      </aside>
      <div id="Dialhome">
        <span id="message">{message}</span>
        <style>
          {`
          div#Dialhome {
            margin-left: calc(1vw + 10pt);
            margin-right: calc(1vw + 10pt);
            padding-left: calc(2vw + 5px);
            padding-right: calc(2vw + 5px);
            padding-top: calc(2vh + 5px);
            padding-bottom: calc(2vh + 5pt);
            background: aliceblue;
          }
          span.totalTotal {
            font-style: italic;
          } 
          #oldNews {
            margin-left: calc(1vw + 1pt);
            margin-right: calc(1vw + 1pt);
            padding-left: calc(1vw + 5px);
            padding-right: calc(1vw + 5px);
            padding-top: calc(1vh + 5px);
            padding-bottom: calc(1vh + 5pt);
            background: antiquewhite	;
          }
        `}
        </style>
      </div>
    </React.Fragment>
  )
}
