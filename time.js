import React, { Component } from 'react';

class DateDisplay extends Component {
  constructor(props) {
    super(props);
    this.state = {
      date: new Date()
    };
  }

  render() {
    const { date } = this.state;
    const formattedDate = date.toDateString();

    return (
      <div>
        <h2>Current Date</h2>
        <p>{formattedDate}</p>
      </div>
    );
  }
}

export default DateDisplay;
