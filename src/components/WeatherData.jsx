import { MdOutlineVisibility } from "react-icons/md";
import { WiHumidity, WiStrongWind } from "react-icons/wi";

function WeatherData({ error, weather }) {
  //const [f, setF] = useState(false);
  function formattedDate() {
    if (!weather) return "";

    const timezoneOffset = weather.timezone;
    const localTime = new Date(Date.now() + timezoneOffset * 1000);

    const options = {
      weekday: "long",
      month: "short",
      day: "numeric",
    };

    return new Intl.DateTimeFormat("en-US", options).format(localTime);
  }

  return (
    <div className="flex justify-center items-center">
      {error ? (
        <p className="text-red-500 text-lg mt-5">{error}</p>
      ) : (
        weather && (
          <div className="text-center flex flex-col items-center">
            {/* City name */}
            <h1 className="text-[2.5rem] font-bold text-[#03245b] mt-5">
              {weather.name}, {weather.sys.country}
            </h1>

            {/* Date */}
            <p className="text-[1.25rem] text-[#03245b]">{formattedDate()}</p>

            {/* Centered weather image + temperature + description */}
            <div className="flex flex-col items-center mt-3">
              <img
                src={`http://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
                alt={weather.weather[0].description}
                className="w-[125px] h-[125px] object-contain"
              />

              <h1 className="text-[#03245b] text-[2.5rem] font-bold -mt-2">
                {Math.round(weather.main.temp)}&deg;C
              </h1>
              <p className="capitalize text-[#03245b]">
                {weather.weather[0].description}
              </p>
            </div>

            {/* Weather details */}
            <div className="flex flex-wrap justify-center gap-8 text-[#03245b] font-semibold mt-6">
              <div className="flex flex-col items-center">
                <MdOutlineVisibility className="text-2xl" />
                <p>{weather.visibility / 1000} km</p>
              </div>

              <div className="flex flex-col items-center">
                <p>Feels Like</p>
                <p>{Math.round(weather.main.feels_like)}&deg;C</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1">
                  <WiHumidity className="text-xl" />
                </div>
                <p>{weather.main.humidity}%</p>
              </div>

              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1">
                  <WiStrongWind className="text-xl" />
                  <p>Wind</p>
                </div>
                <p>{Math.round(weather.wind.speed)} m/s</p>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}

export default WeatherData;
