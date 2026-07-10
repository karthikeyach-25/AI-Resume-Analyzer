import {useEffect,useState} from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
}
from "recharts";



function Dashboard(){


const [data,setData]=useState(null);



useEffect(()=>{


    loadDashboard();


},[]);



const loadDashboard=async()=>{


    try{


        const response =
        await API.get(
            "/analysis/dashboard"
        );


        setData(response.data);


    }

    catch(error){

        console.log(error);

    }


};




return (

<>


<Navbar/>


<div className="container">


<h1>
Dashboard
</h1>



{
data &&

<>


<div className="dashboard-grid">


<div className="dashboard-card">

<h2>
Total Resumes
</h2>

<h1>
{data.total_resumes}
</h1>

</div>




<div className="dashboard-card">

<h2>
Average Score
</h2>

<h1>
{data.average_score}%
</h1>

</div>




<div className="dashboard-card">

<h2>
Best Score
</h2>

<h1>
{data.best_score}%
</h1>

</div>


</div>





<div className="result-card">


<h2>
Resume Scores
</h2>



<ResponsiveContainer
width="100%"
height={300}
>


<BarChart

data={
(data.scores || []).map(
(score,index)=>({

name:`Resume ${index+1}`,

score:score

})
)

}


>


<XAxis dataKey="name"/>


<YAxis/>


<Tooltip/>


<Bar

dataKey="score"

/>


</BarChart>


</ResponsiveContainer>


</div>


</>

}


</div>


</>

);


}


export default Dashboard;