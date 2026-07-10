import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Register(){

    const [username,setUsername] = useState("");

    const [password,setPassword] = useState("");



    const handleRegister = async(e)=>{

        e.preventDefault();


        try{

            const response = await API.post(
                "/auth/register",
                null,
                {
                    params:{
                        username,
                        password
                    }
                }
            );


            alert(response.data.message);


        }
        catch(error){

            console.log(error);

            alert("Registration failed");

        }

    };



    return (

        <div className="container">

            <h1>
                Register
            </h1>


            <form onSubmit={handleRegister}>


                <input

                placeholder="Username"

                value={username}

                onChange={
                    e=>setUsername(e.target.value)
                }

                />


                <br/><br/>


                <input

                type="password"

                placeholder="Password"

                value={password}

                onChange={
                    e=>setPassword(e.target.value)
                }

                />


                <br/><br/>


                <button>
                    Register
                </button>


            </form>


        </div>

    );

    return (

        <>

        <Navbar/>

        <div className="container">

            ...

        </div>

        </>

    );

}


export default Register;