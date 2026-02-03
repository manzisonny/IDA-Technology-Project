import { Component } from "react";

class state1 extends Component {

constructor(props){
    super(props);

    this.state = { city:"Kigali", Name:"Aime", Age:50 };  
}

change =()=>{
    alert("Updating.....")
this.setState=({city:"Kampala"})// set  State are use to change the
console.log(this.state)    
}
render(){
    return(
        <>
        <h1>Contact us on {this.state.Name} and the city is {this.state.city} this age is {this.state.Age}</h1>
        <button onClick={this.change}>Update the information</button>
        </>
    );
}
}
export default state1;