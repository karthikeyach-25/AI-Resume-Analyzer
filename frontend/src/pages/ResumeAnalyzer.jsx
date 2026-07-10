import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

import Navbar from "../components/Navbar";
import Loader from "../components/Loader";
import ResultCard from "../components/ResultCard";


function ResumeAnalyzer() {


    const [file, setFile] = useState(null);

    const [jobDescription, setJobDescription] = useState("");

    const [result, setResult] = useState(null);

    const [loading, setLoading] = useState(false);


    const navigate = useNavigate();


    useEffect(()=>{


        const token = localStorage.getItem(
            "token"
        );


        if(!token){

            navigate("/login");

        }


    },[]);

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!file || !jobDescription) {

            alert(
                "Please upload resume and enter job description"
            );

            return;

        }



        const formData = new FormData();


        formData.append(
            "file",
            file
        );


        formData.append(
            "job_description",
            jobDescription
        );



        try {


            setLoading(true);


            const response = await API.post(

                "/analysis/analyze",

                formData,

                {
                    headers: {

                        "Content-Type": "multipart/form-data"

                    }

                }

            );


            console.log(
                "API RESPONSE:",
                response.data
            );


            setResult(
                response.data
            );


        }


        catch(error) {


            console.log(
                "FULL ERROR:",
                error
            );


            alert(
                "Backend Error - Check Console"
            );


        }


        finally {


            setLoading(false);


        }


    };




    return (

        <>


            <Navbar />


            <div className="container">


                <h1>
                    AI Resume Analyzer
                </h1>



                <form onSubmit={handleSubmit}>


                    <input

                        type="file"

                        accept=".pdf"

                        onChange={(e) => {

                            setFile(
                                e.target.files[0]
                            );

                        }}

                    />



                    <br />
                    <br />



                    <textarea

                        placeholder="Enter Job Description"

                        rows="8"

                        value={jobDescription}

                        onChange={(e) => {

                            setJobDescription(
                                e.target.value
                            );

                        }}

                    />



                    <br />
                    <br />



                    <button type="submit">

                        Analyze Resume

                    </button>



                </form>



                {
                    loading && <Loader />
                }



                {
                    result && (

                        <ResultCard

                            result={result}

                        />

                    )
                }



            </div>


        </>

    );

}


export default ResumeAnalyzer;