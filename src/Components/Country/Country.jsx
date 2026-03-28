import React, { useState } from 'react';
import "./Country.css";

const Country = ({country,handleVisited,handleFlags}) => {
    const [visited,setVisited]= useState(false);

    const handleCountry =()=>{

        handleVisited(country);

        if(visited){
            setVisited(false);
        }
        else{
            setVisited(true);
        }

    }


    return (
        <div className={`country-card ${visited && `country-visited`}`}>
            <img src={country.flags.flags.png} alt={country.flags.flags.alt}/>
             <h3>Name:{country.name.common}</h3>            
            <p>Capital City :{country.capital.capital}</p>
            <p>Total population:{country.population.population}</p>
            <p>Total Area : {country.area.area}
                {country.area.area>300000?" Big Country" :" Small Country"}
            </p>
            <button onClick={handleCountry}>
                {visited?"Visited":"Not Visited"}
            </button>
            <button onClick={()=> {handleFlags(country?.flags?.flags?.png)}}>Add Flags</button>
        </div>
    );
};

export default Country;