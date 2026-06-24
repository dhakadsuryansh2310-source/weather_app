import React, { Fragment, useEffect, useRef, useState } from 'react'
import cloudy from "../assets/cloudy-day-1.svg"
import rainy_1 from "../assets/rainy-1.svg"
import rainy_7 from "../assets/rainy-7.svg"
import snowy_1 from "../assets/snowy-1.svg"
import thunder from "../assets/thunder.svg"
import cloudy_2 from "../assets/cloudy-day-3.svg"
import snowy_6 from "../assets/snowy-1.svg"
import day from "../assets/day.svg"
import celcius from "../assets/celcius.png"
import wind from "../assets/wind_nn.png"
import humidity from "../assets/727790.png"

const Weather = () => {


    const weatherIcons = {
        "Clouds": cloudy_2,
        "Clear": day,
        "Rain": rainy_7,
        "Drizzle": rainy_1,
        "Snow": snowy_6,
        "Thunderstorm": thunder,
        "Mist": cloudy,
    }

    const [weatherData, setweatherData] = useState(false)

    const inputRef = useRef()

    const getData = async (city) => {

        if (city == "") {
            return alert("please enter a city")
        }

        try {
            const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_API_KEY}`
            const response = await fetch(url)
            const data = await response.json()
            if (response.status == 404) {
                return alert("city not found")
            }
            console.log(data)

            const icon = weatherIcons[data.weather[0].main] || day
            setweatherData({
                city: data.name,
                temp: Math.floor(data.main.temp),
                wind: data.wind.speed,
                humidity: data.main.humidity,
                icon: icon,
                main: data.weather[0].main
            })
            console.log(weatherData)

        } catch (error) {

        }
    }

    const searchCity = () => {
        const city = inputRef.current.value
        getData(city)
    }
    console.log(weatherData)



    return (
        <div className='bg-cyan-700 h-screen flex items-center justify-center'>
            <div className='bg-blue-200 p-5 w-100 h-fit rounded-2xl flex flex-col items-center justify-start '>
                <div className='flex gap-5'>
                    <input ref={inputRef} className='mt-10 p-2 bg-blue-900 rounded-4xl text-white' type="text" name="city" placeholder='enter city' id="" />
                    <button onClick={() => { searchCity() }} className='mt-10 bg-blue-600 text-white rounded-4xl p-2'>search</button>
                </div>
                {weatherData ? <div className='flex flex-col items-center justify-between'>
                    <img className='h-36' src={weatherData.icon} alt="Weather Icon" />
                    <h1 className='text-7xl'>{weatherData.temp}°C</h1>
                    <h3 className='text-2xl'>{weatherData.main}</h3>
                    <h2 className='text-5xl'>{weatherData.city}</h2>
                    
                    <div className='flex mt-5 gap-8'>
                        <div>

                            <img className='h-10' src={humidity} alt="Humidity Icon" />
                            <h3 className='text-3xl'>{weatherData.humidity} <span className='text-xs'>humidity</span> </h3>

                        </div>
                        <div>

                            <img className='h-10 w-auto' src={wind} alt="Wind Icon" />
                            <h3 className='text-3xl'>{weatherData.wind} <span className='text-xs'>km/h</span></h3>

                        </div>

                    </div>

                </div> : <h1 className='font-extralight mt-10'>Please enter a city to get the weather data</h1>}

            </div>
        </div>
    )
}

export default Weather