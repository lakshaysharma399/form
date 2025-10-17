import { useState, } from "react";
import {  } from "module";

function UserForm() {

    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [mail, setMail] = useState("");

    function handleName(e) {

        setName(e.target.value);

    }

    function handleMessage(e) {

        setPhone(e.target.value);

    }

    function handleMail(e) {

        setMail(e.target.value);

    }

    function handleSubmit(e) {
        e.preventDefault();

        alert("form submitted");
    }


    return (
        <>

            <form onSubmit={handleSubmit}>
                <label htmlFor="">Name</label>
                <input type="text" onChange={handleName} value={name}/>

                <label htmlFor="">Phone</label>
                <input type="phone" onChange={handleMessage} value={phone}/>

                <label htmlFor="">Mail</label>
                <input type="email" onChange={handleMail} value={mail}/>

                <button type="submit">submit</button>
            </form>
        </>
    )
}


export default UserForm;