import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";


import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import History from "./pages/History";
import Login from "./pages/Login";
import ProtectedRoute from "./components/ProtectedRoute";
import Dashboard from "./pages/Dashboard";


function App(){


return (


<BrowserRouter>


<Routes>



<Route

path="/login"

element={<Login/>}

/>




<Route

path="/"

element={

<ProtectedRoute>

<ResumeAnalyzer/>

</ProtectedRoute>

}

/>



<Route

path="/history"

element={

<ProtectedRoute>

<History/>

</ProtectedRoute>


}



/>

<Route

path="/dashboard"

element={

<ProtectedRoute>

<Dashboard/>

</ProtectedRoute>

}

/>

</Routes>


</BrowserRouter>


);


}


export default App;