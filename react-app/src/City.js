import React, { Component } from "react";

class City extends Component {
  constructor(props) {
    super(props);
    this.state = { city: "Mysore" };
    console.log("Constructor called");
  }

  static getDerivedStateFromProps(nextProps, prevState) {
    console.log("getDerivedStateFromProps");
    return null;
  }

  componentDidMount() {
    console.log("componentDidMount");
    setTimeout(() => {
      this.setState({ city: "Bangalore" });
    }, 2000);
  }

  shouldComponentUpdate(nextProps, nextState) {
    console.log("shouldComponentUpdate");
    return true;
  }

  getSnapshotBeforeUpdate(prevProps, prevState) {
    console.log("getSnapshotBeforeUpdate");
    return null;
  }

  componentDidUpdate(prevProps, prevState, snapshot) {
    console.log("componentDidUpdate");
    console.log(
      `Old city: ${prevState.city}, New city: ${this.state.city}`
    );
  }

  render() {
    console.log("Rendering");
    return (
      <div>
        <h2>City: {this.state.city}</h2>
      </div>
    );
  }
}

export default City;
