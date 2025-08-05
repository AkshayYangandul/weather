import logo from './logo.svg';
import './App.css';
import { use, useEffect, useState } from 'react';

function App() {
  let [city, setCity] = useState('')
  let [wDetails, setWDetails] = useState()
  let [isLoding, setIsLoading] = useState(false)
  let [counter, setCounter] = useState(0)
  let getData = (event) => {
    setIsLoading(true)
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=751d66e130befad396405dc13796a57c&units=metric`)
      .then((res) => res.json())
      .then((finalRes) => {
        if (finalRes.cod == "404") {
          setWDetails(undefined)
        }
        else {
          setWDetails(finalRes)
        }

        setIsLoading(false)

      })

    event.preventDefault();
    setCity('')
  }

  let changeCounter = () => {
    setCounter(counter + 1)
  }

  useEffect(() => {
    console.log("Welcome to useEffect()")
  })



  return (
    <div className='w-[100%] h-[100vh] bg-[#2e9af2]'>

      <div className='max-w-[1320px] mx-auto'>
        <h1 className='text-[40px] font-bold py-[50px] text-white'>Simple Wheather App</h1>

        <form onSubmit={getData}>
          <input type='text' value={city} onChange={(e) => setCity(e.target.value)} className='w-[300px] h-[40px] pl-3' placeholder='City Name...' /> <button className=' bg-[#fe3d36] text-white w-[70px] h-[40px]'>Submit</button>
        </form>


        <div className='w-[400px] mx-auto bg-white shadow-lg mt-[40px] p-[25px] relative'>

          <img src='	https://media.tenor.com/wpSo-8CrXqUAAAAi/loading-loading-forever.gif' width={40} className={`absolute left-[86%] ${isLoding ? '' : 'hidden'} `} />

          {wDetails !== undefined
            ?
            <>
              <h3 className='font-bold text-[30px]'>{wDetails.name} <span className='bg-[yellow]'>{wDetails.sys.country}</span></h3>
              <h2 className='font-bold text-[40px]'>
                {wDetails.main.temp}°c
              </h2>
              <img src={`https://openweathermap.org/img/w/${wDetails.weather[0].icon}.png`} />
              <p className='font-bold text-[20px]'>
                {wDetails.weather[0].description}
              </p>
            </>
            :

            "No Data Found"
          }



        </div>
      </div>

    </div>
  );
}

export default App;
