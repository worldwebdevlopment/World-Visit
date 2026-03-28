import { Suspense } from "react"
import Countries from "./Components/Countries/Countries"

const fetchUser = fetch("https://openapi.programming-hero.com/api/all")
.then(res=>res.json())

function App(){
    return(
        <div>
            <Suspense fallback={<h1>Loading...</h1>}>
            <Countries fetchUser ={fetchUser}></Countries>
            </Suspense>
        </div>
    )
}

export default App;