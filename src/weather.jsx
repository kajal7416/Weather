import React from 'react'
import { useState } from 'react'
import './weather.css';

export default function Weather() {
    let [wed, setWed] = useState('')
    let [weather, setWeather] = useState()

    let Data1 = (e) => {
        fetch(`https://api.openweathermap.org/data/2.5/weather?q=${wed}&appid=751d66e130befad396405dc13796a57c&units=metric`)
            .then((wedh) => wedh.json())
            .then((finalwedh) => {
                if (finalwedh.code == "404") {
                    setWeather(undefined)
                }
                else {
                    setWeather(finalwedh)
                }
                console.log(finalwedh)
            })
        e.preventDefault()
        setWed('')

    }
    return (
        <div className='main1'>
            <div className='container show1'>
                <div className='title'><h1>Weather App</h1></div>
                <div className='weather-app'>
                    
                    <div className='form'>
                    <form onSubmit={Data1}>
                        <div className='input'><input type='text' value={wed} onChange={(e) => setWed(e.target.value)} placeholder='Enter City' className='input1'></input>
                        <i class="fa-solid fa-magnifying-glass"></i> <button className='sub'>Submit</button>
                        </div>
                    </form>
                    </div>
                </div>
                {weather !== undefined ?
                    <>
                        <div className='weather1'>
                            <div className='name'>
                                <div className='name1'>
                                    <div>
                                        <h1>{weather.name}</h1>
                                        <h5>country:  {weather.sys.country}</h5>
                                    </div>
                                    <div className='water'><i class="fa-solid fa-water"></i></div>
                                </div>


                                <h2 className='temp'> <i class="fa-solid fa-cloud"></i> {weather.main.temp}°
                                </h2>
                            </div>
                            <div className='detail'>
                                <h2>Weather</h2>
                                <div><h5>Humidity:  {weather.main.humidity}%</h5>
                                <h5>Widespread Dust</h5>
                                <h5>Wind: {weather.wind.speed}km/h</h5>
</div>

                            </div>

                        </div>



                        <div className='weather'>

                            {/* <h4><i class="fa-solid fa-cloud"></i>weather:  {weather.weather[0].description}</h4> */}
                            <div className='wed'>
                                <h4> <i class="fa-solid fa-temperature-low"></i><br></br> Temp_min:  <br></br>{weather.main.temp_min}</h4>
                            </div>

                            <div className='wed'>
                                <h4><i class="fa-solid fa-temperature-high"></i><br></br> Temp_max: <br></br> {weather.main.temp_max}</h4></div>
                            <div className='wed'>
                                <h4><i class="fa-regular fa-eye-slash"></i><br></br>Visibility:  <br></br>{weather.visibility}</h4>
                            </div>
                            <div className='wed'>
                                <h4><i class="fa-solid fa-timeline"></i><br></br>Timezone: <br></br> {weather.timezone}</h4>
                            </div>

                            <div className='wed'>
                                <h4><i class="fa-solid fa-mattress-pillow"></i><br></br>Pressure: <br></br> {weather.main.pressure}</h4>
                            </div>

                        </div>
                    </>
                    : <div className='no-data'><h3>No Data</h3></div>}
            </div>
        </div>
    )
}
