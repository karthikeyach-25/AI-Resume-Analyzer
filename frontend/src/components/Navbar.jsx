import { useNavigate } from "react-router-dom";


function Navbar(){


    const navigate = useNavigate();


    const token = localStorage.getItem("token");



    const logout = ()=>{


        localStorage.removeItem("token");


        navigate("/login");


    };



    return (

        <nav className="navbar">


            <h2>
                AI Resume Analyzer
            </h2>



            <div>


                {
                    token &&

                    <>

                    <button
                    onClick={() => navigate("/")}
                    >
                        Analyze
                    </button>

                    <button
                    onClick={() => navigate("/dashboard")}
                    >
                        Dashboard
                    </button>

                    <button
                    onClick={() => navigate("/history")}
                    >
                        History
                    </button>



                    <button
                    onClick={logout}
                    >
                        Logout
                    </button>


                    </>

                }



            </div>



        </nav>

    );

}


export default Navbar;