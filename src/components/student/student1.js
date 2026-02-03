import React from "react";
import axios from 'axios';

function Students() {
    const [formData, setForData] = useState({
        Sid: "",
        Sfname: "",
        Slname: "",
        Sbdate: "",
        Sgender: "",
        Saddress: "",
        Sphone: "",
        Semail: "",
        Spid: "",
        Scid: "",
    });

    // Function to handle form input changes
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value});
    };

    //Function to submit the form data using Axios
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post("https://jsonplaceholder.typicode.com/posts", formData);
            console.log("Student created:", response.data);
        } catch(error) {
            console.error("Error creating post:", error);
        }
    };

    return (
        <>
        <form>
            <div className="form">
                <div className="form-body">
                    <div className="username">
                        <label className="form__label" htmlfor="StudentID">Student ID</label>
                        <input className="form__input" type="text" id="StudentID" name="Sid" value={formData.Sid} placeholder="Student ID" onchange={handleChange}/>
                    </div>

                    <div className="FirstName">
                        <label className="form__label" htmlfor="StudentFirstname">First Name</label>
                        <input className="form__input" type="text" id="StudentFirstname" name="Sfname" value={formData.Sid} placeholder="First Name" onchange={handleChange}/>
                    </div>
                    
                    <div className="LastName">
                        <label className="form__label" htmlfor="StudentLatName">Last Name</label>
                        <input className="form__input" type="text" id="StudentLastName" name="Slname" value={formData.Sid} placeholder="Last Name" onchange={handleChange}/>
                    </div>

                    <div className="dateofbirth">
                        <label className="form__label" htmlfor="StudentDateofbirth">Date Of Birth</label>
                        <input className="form__input" type="text" id="StudentsDateofbirth" name="Sbdate" value={formData.Sid} placeholder="Date Of Birth" onchange={handleChange}/>
                    </div>

                    <div className="address">
                        <label className="form__label" htmlfor="StudentAddress">Student Address</label>
                        <input className="form__input" type="text" id="StudentAddress" name="Saddress" value={formData.Sid} placeholder="Address" onchange={handleChange}/>
                    </div>

                    <div className="Phone Number">
                        <label className="form__label" htmlfor="Phone number">Phone Number</label>
                        <input className="form__input" type="text" id="StudentPhoneNumber" name="Spnumber" value={formData.Sid} placeholder="Phone Number" onchange={handleChange}/>
                    </div>

                    <div className="email">
                        <label className="form__label" htmlfor="StudentEmail">Student Email</label>
                        <input className="form__input" type="text" id="StudentEmail" name="Semail" value={formData.Sid} placeholder="Email" onchange={handleChange}/>
                    </div>

                    <div className="ParentID">
                        <label className="form__label" htmlfor="Parent ID">Parent ID</label>
                        <input className="form__input" type="text" id="StudentParentID" name="Spid" value={formData.Sid} placeholder="Parent ID" onchange={handleChange}/>
                    </div>

                    <div className="ClassroomID">
                        <label className="form__label" htmlfor="ClassroomID">Classroom ID</label>
                        <input className="form__input" type="text" id="Scid" name="ClassroomID" value={formData.Scid} placeholder="Classroom ID" onchange={handleChange}/>
                    </div>
                </div>
                <div className="footer">
                    <button type="submit" className="btn bg-info" onclick ={handleSubmit}>Register</button>
                    <button type="button" className="btn bg-info">Delete</button>
                    <button type="button" className="btn bg-info">Update</button>
                    <button type="button" className="btn bg-denger">View</button>
                </div>
            </div>
        </form>
        </>
    )
}

export default Students;
