//  danmckeown.info #5 copyright 2017
//  notepad.js
import React, { Component } from 'react';
import Textframe from "./textframe";

class NotePadPage extends Component {
  constructor() {
    super();
    this.x = `<header id='topheader'>
      <span id="website"><a href='https://pacificio.com'>Get Your Web Site</a></li>
    </header>`;
    var localText = "";
    this.state = { value: localText };
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(event) {
    this.setState({ value: event.target.value });
  }

  handleSubmit(event) {
    console.log('A note was submitted: ' + this.state.value);
    localStorage.setItem('usernote', this.state.value);
    event.preventDefault();
  }

  componentDidMount() {
    var value = localStorage.getItem('usernote');
    console.log('got locally stored item [in componentWillMount]: ' + value);
    this.setState({ value: value });
  }

  render() {
    return (
      <React.Fragment>
        <Textframe />

        <div id="notepad" className="content">

          <section id="notes_section">
            <h1>User Notes</h1>

            <div id="note">
              <form id="note_form" onSubmit={this.handleSubmit}>
                <textarea value={this.state.value} onChange={this.handleChange} id="userinput" />
                <br />
                <button id="saver" onChange={this.saveInput} className="qw">
                  update
              </button>
              </form>
            </div>
          </section>
          <style>{`
      header#topheader #website {
        background: #ffcaa3;
        font-family: Futura, "Lucdia Grande", "Ubuntu Sans", sans-serif;
        font-size: 0.75rem;
      }
      div#notepad {
        margin-left: calc(1vw + 5px);
      }
      div#notepad textarea {
        width: calc(15vw + 10rem);
        height: 30vh;
        border: 1px solid #ccc;
      }
      div#notepad  input, div#notepad  select, div#notepad textarea {
        padding: .5em .6em;
        margin-bottom: 0.3em;
        margin-top: 0.2em;
        display: inline-block;
      }
    `}</style>
        </div>
      </React.Fragment>
    );
  }
}

export default NotePadPage
