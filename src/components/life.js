import React from "react";
import ReactDOM from 'react-dom/client';

class life extends React.Components {
    constructor(props) {
        super(props);
        this.state = {favoritecolor:"red"};
    }
    ComponentDidMount() {
        setTimeout(() => {
            this.setState({favouritecolor: "yellow"})
        }, 1000) 
    }
    render() {
        return (
            <h1>My Favourite Color is {this.state.favouritecolor}</h1>
        );
    }
}