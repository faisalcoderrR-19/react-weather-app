import React, { useState } from 'react'
import '../Components/Weather.css'
import { FaSearch } from 'react-icons/fa';
import { MdLocationOn } from "react-icons/md";
import { FaWind } from 'react-icons/fa';
import { WiHumidity } from 'react-icons/wi';




export const Weather = () => {

const [city,setCity] = useState('');
const [ weather,setWeather] = useState();
const [error, setError]  = useState('')

const API_KEY = "878ef87624238ced4acdc3e32964f47e";
const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;

function handleonchange(e){
  setCity(e.target.value)

  

}

async function fetchData(){
    try {
      let response =  await fetch(url);
      let  output =   await  response.json();
      if(response.ok){
        setWeather(output);
       
        setError('');
      } else {
        setError('No Data Found.  Please Enter Valid City Name.')
      }
        
    } catch (error) {
        
    }
    setCity('')
}

  return (
   
        <div className="container">
            <div className="city">
                <input type='text' value={city}  onChange={handleonchange} placeholder='Enter City, Country '/> 
                <button onClick={() => fetchData()}>
                    <FaSearch></FaSearch>
                    </button>
               
            </div>
            {
               error  && <p className='error-message' >{error}</p>
            }
            {
                weather && weather.weather &&
                <div className='content' >

                    <div className='weather-image' >
                        <img src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`} alt=''></img>
                        <h3 className='desc'>{weather.weather[0].description}</h3>
                    </div>

                    <div className='weather-temp'>{Math.trunc(weather.main.temp)}<span>&deg;C</span></div>

                    <div className='weather-city'>
                        <div className="location">
                            <MdLocationOn/>
                           
                        </div>
                         <p>{weather.name}.<span>{weather.sys.country}</span></p>
                    </div>

                        <div className="weather-stats">
                            <div className="wind">
                                <div className="wind-icon">
                                    <FaWind/>
                                </div>
                                    <h3 className='wind-speed' >{weather.wind.speed}<span>km/h</span></h3>
                                    <h3 className='wind-Heading'>Wind Speed</h3>
                              </div>   

                                <div className="humidity">
                                    <div className="humidity-icon">
                                        <WiHumidity/>
                                    </div>
                                    <h3 className='humidity-percent'>{weather.main.humidity}%</h3>
                                    <h3 className='humidity-Heading'>Humidity</h3>
                                </div>
                               
                           
                        </div>
                   

                </div>
            }

        </div>


 

  )
}
