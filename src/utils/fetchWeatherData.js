const fetchWeatherData = async (location) => {
  try {
    const response = await fetch(
      // eslint-disable-next-line no-undef
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}/today?unitGroup=metric&include=current&key=${process.env.WEBPACK_API_KEY}&contentType=json`
    );
    if (response.status === 400)
      throw Error(`Location (${location}) not found!`);
    if (!response.ok) throw Error(`${response.status}`);
    const json = await response.json();
    return {
      location: json.resolvedAddress,
      icon: json.currentConditions.icon,
      conditions: json.currentConditions.conditions,
      temp: json.currentConditions.temp,
      feelslike: json.currentConditions.feelslike,
      humidity: json.currentConditions.humidity,
      windspeed: json.currentConditions.windspeed,
    };
  } catch (e) {
    console.error('Error in fetching weather data:', e.message);
    throw e.message;
  }
};

export default fetchWeatherData;
