import React, { use, useState } from 'react';
import Country from '../Country/Country';
import "./Countries.css";

const Countries = ({fetchUser}) => {
    const [visitedCountry,setVisitedCountry]=useState([]);
    const [visitedFlags,setVisitedFlags]=useState([]);
    const [search,setSearch]=useState("");

    const handleVisited = (country)=>{
        const newVisitedCountry = [...visitedCountry,country];
        setVisitedCountry(newVisitedCountry);

    }

    const handleFlags =(flag)=>{
        const newVisitedFlags = [...visitedFlags,flag];
        setVisitedFlags(newVisitedFlags);

    }

    const result = use(fetchUser);
    const countries = result.countries;
    const filterCountries = countries.filter(country => 
        country.name.common.toLowerCase().includes(search.toLowerCase())
    )
    return (
        <div>
            <div className='search-container'>
                <input
                type = "text"
                value ={search}
                placeholder='search here country'
                onChange={(e)=> setSearch(e.target.value)}
                className='search-container-filter'
                />
            </div>
            <h2>Total Countries: {countries.length}</h2>
            <p>Total Visited Country :{visitedCountry.length}</p>
            <ol>
                {visitedCountry.map(country =><li>{country.name.common}</li>)}
            </ol>
            <div className='flag-container'>
                {
                    visitedFlags.map(flag=><img src={flag}></img>)
                }
            </div>
            <p>Total Visited Flags:{visitedFlags.length}</p>
            <div className='countries-container'>
                 {
               filterCountries.map(country =><Country country={country}
                    handleVisited ={ handleVisited}
                    handleFlags ={handleFlags}
                ></Country>)
                } 
            </div>
        </div>
    );
};

export default Countries;