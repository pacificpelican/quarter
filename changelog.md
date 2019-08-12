# Changelog for [Quarter App](https://quarter.pacificio.com)
# See also the [readme](README.md)

- **v0.01.15-v0.11.3** Add "dial-home" feature to Settings (in Dialhome component) which calls a public resource on sanity.io which is whitelisted for localhost:3000; Add (and fix) export feature to Scorecard that allows full data export as 1 large object or smaller ones using react-json-view; update icons for dev and Windows; update Mac signing configuration; update Edit UI (remove useless back buttons and remove break tag); show more data on Delete component display; replace purple-orange (old school Ubuntu more or less) menu bar gradient with more subtle grays of decreasing brightness

- **v0.10.14**: Add Scorecard component with total amounts; Use cascade-scoping to make some form component CSS more specific and less leaky (especially when used in the Tabs component)

- **v0.10.13**: Add Splashpage to act as new front page: includes basic summary of app features

- **v0.10.12**: change Spiral into Notepad--DOM-storage based scratch pad, remove unncessary fetch command from payer and prospector and Orgform

- **v0.10.11**: move shared CSS from form child components into App.css, add cascade property to component CSS for form child components, add color background to below-menu-bar, update layout of Objectbrowser (default styled buttons, no unneeded margin before button, &c.)

- **v0.10.10**: update button styling, update layout of Desk (renamed Viewdesk in tabs menu) and related components: use apple-picker derived header, remove old links menu; update layout CSS to include edge case elements (inputs with specific class name &c) in some form components, remove global attribute from the CSS style tags in some components

- **v0.10.9**: update delete functionality to not repeat as many tuples, add first version of prop-based Edit2 UI, add changelog

- **v0.10.8**: These are the changes that had been implemented by the tagging of this version (7/19/2019): 

- √ drop-down forms for picking foreign key links to other objects: 
	- Prospects in Clientform
	- Prospects in Pitchesform
	- Clients in Interactionsform
	- Clients in Timeform
	- Clients in Carform
	- Clients in Accountsrecievableform
	- A/P in Taxform
	- A/R in Invoiceform
- √ Timeform includes a checkbox with an option to create a new A/R, this needs to be re-implemented
- √Invoice Printout needs to get data using the new API + needs a fix for its buggy (show 1st always) behavior

- √ update front page so tabs just link to apple-picker features and browse/edit features get routes
	- streamline apple-picker (kiwi-knife) UI (header: links at top &c.)
	- use reach-router (or next-router) to make Objectbrowser and similar Seis components available at URLs, link from front page;
	- or:
	- enable the Edit component from Seis but with props instead of params and front-end db instead of server API to back-end db
- √fix the non-unique key issues (as already fixed in Seis) in components that display objects

- √re-implement the Settings feature in apple-picker: nominally, set org name there, get org name in form components
