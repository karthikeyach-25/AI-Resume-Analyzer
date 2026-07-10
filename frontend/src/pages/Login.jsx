import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";


function Login(){


    const navigate = useNavigate();


    const [username,setUsername] = useState("");

    const [password,setPassword] = useState("");



    const handleLogin = async(e)=>{


        e.preventDefault();



        try{


            const formData = new URLSearchParams();



            formData.append(
                "username",
                username
            );


            formData.append(
                "password",
                password
            );



            const response = await API.post(


                "/auth/login",


                formData,


                {

                    headers:{

                        "Content-Type":
                        "application/x-www-form-urlencoded"

                    }

                }


            );



            localStorage.setItem(

                "token",

                response.data.access_token

            );



            alert(
                "Login successful"
            );



            navigate("/history");



        }


        catch(error){


            console.log(error.response);


            alert(
                "Login failed"
            );


        }


    };



    return (


        <>


        <Navbar/>



        <div className="container">



            <h1>
                Login
            </h1>




            <form onSubmit={handleLogin}>



                <input

                placeholder="Username"

                value={username}

                onChange={
                    (e)=>
                    setUsername(e.target.value)
                }

                />



                <br/>
                <br/>




                <input

                type="password"

                placeholder="Password"

                value={password}

                onChange={
                    (e)=>
                    setPassword(e.target.value)
                }

                />



                <br/>
                <br/>




                <button type="submit">

                    Login

                </button>



            </form>



        </div>


        </>


    );

}



export default Login;