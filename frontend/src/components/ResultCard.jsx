function ResultCard({result}){


    return (

        <div className="result-card">


            <h2>
                Analysis Result
            </h2>



            <div className="score-box">


                <h1 className="score">

                    {result.match_percentage}%

                </h1>


                <div className="progress-container">


                <div

                    className="progress-bar"

                    style={{

                        width:`${result.match_percentage}%`

                    }}


                />


                </div>


                <p>
                    Resume Match Score
                </p>


            </div>




            <div className="section">


                <h3>
                    Resume:
                </h3>


                <p>
                    {result.filename}
                </p>


            </div>




            <div className="section">


                <h3>
                    Existing Skills
                </h3>


                <div className="skills">


                {
                    result.existing_skills.map(
                        (skill,index)=>(

                        <span
                        key={index}
                        className="skill existing"
                        >

                            {skill}

                        </span>

                        )
                    )
                }


                </div>


            </div>





            <div className="section">


                <h3>
                    Missing Skills
                </h3>


                <div className="skills">


                {
                    result.missing_skills.map(
                        (skill,index)=>(

                        <span
                        key={index}
                        className="skill missing"
                        >

                            {skill}

                        </span>

                        )
                    )
                }


                </div>


            </div>





            <div className="section">


                <h3>
                    Suggestions
                </h3>



                <ul>


                {
                    result.suggestions.map(
                        (item,index)=>(

                        <li key={index}>

                            {item}

                        </li>

                        )
                    )
                }


                </ul>


            </div>



        </div>

    );


}


export default ResultCard;