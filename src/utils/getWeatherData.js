const getWeatherData = async (city) => {
  try {
    const response = await fetch(
      // eslint-disable-next-line no-undef
      `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}/today?unitGroup=metric&include=current&key=${process.env.WEBPACK_API_KEY}&contentType=json`
    );
    if (!response.ok) throw Error('Fetching failed');
    const json = await response.json();
    return json;
  } catch (e) {
    console.error('Error in getting weather data:', e);
  }
};

export default getWeatherData;
