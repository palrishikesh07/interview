const weatherData = {
    Bangalore:{
        city:"Bangalore",
        temperature:28,
        humidity:65,
        condition:"Cloudy"
    },
    Mumbai:{
        city:"Mumbai",
        temperature:32,
        humidity:75,
        condition:"Sunny"
    },
    Delhi:{
        city:"Delhi",
        temperature:35,
        humidity:45,
        condition:"Hot"
    }
}

export function getWeather(city){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
            const data = weatherData[city];
            if(data){
                resolve(data);
            }
            else{
                reject(new Error("City not found"))
            }
            
        }, 1000);
    })
}