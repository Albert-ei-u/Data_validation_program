import { useState } from "react";
import "./Form.css";

function Form(){
    const [name, setName]=useState("");
    const [email, setEmail]=useState("");

    function handleSubmit(e){
        e.preventDefault();
        console.log("Name:",name);
        console.log("Email:",email);
    }

    return (
        
        <div>
            <h2>Simple react form</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Enter name" value={name} onChange={(e)=>setName(e.target.value)}/>
                <input type="email" placeholder="Enter email" value={email} onChange={(e)=>setEmail(e.target.value)}/>
                <br/><br/>
                <button type="submit">Submit</button>
            </form>            
        </div>
    );
}


export default Form;
