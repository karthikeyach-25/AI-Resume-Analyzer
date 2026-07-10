import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";


function History(){


    const [history,setHistory] = useState([]);

    const [loading,setLoading] = useState(true);



    useEffect(()=>{


        fetchHistory();


    },[]);



    const fetchHistory = async()=>{


        try{


            const response = await API.get(
                "/analysis/history"
            );


            setHistory(
                response.data
            );


        }
        catch(error){

            console.log(error);

            alert(
                "Unable to load history"
            );

        }
        finally{

            setLoading(false);

        }


    };



    return (

        <>

        <Navbar/>


        <div className="container">


            <h1>
                Resume Analysis History
            </h1>



            {
                loading &&

                <p>
                    Loading...
                </p>

            }



            {
                !loading && history.length === 0 &&

                <p>
                    No analysis found
                </p>

            }




            {
                history.map((item,index)=>(


                    <div 
                    className="result-card"
                    key={index}
                    >


                        <h2>
                            {item.filename}
                        </h2>


                        <h3>
                            Match Score:
                            {" "}
                            {item.match_percentage}%
                        </h3>



                        <div className="section">


                            <h3>
                                Existing Skills
                            </h3>


                            {
                                item.existing_skills.map(
                                    (skill,i)=>(

                                    <span 
                                    className="skill existing"
                                    key={i}
                                    >

                                        {skill}

                                    </span>

                                    )

                                )
                            }


                        </div>




                        <div className="section">


                            <h3>
                                Missing Skills
                            </h3>


                            {
                                item.missing_skills.map(
                                    (skill,i)=>(

                                    <span 
                                    className="skill missing"
                                    key={i}
                                    >

                                        {skill}

                                    </span>

                                    )

                                )
                            }


                        </div>


                    </div>


                ))

            }



        </div>


        </>

    );

}


export default History;