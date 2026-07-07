export type WeatherAPIResponseDay = {
    _code: number;
    icon: string;
    date: string;
    day: string;
    condition: {
        name: string;
        text: string;
        icon: string;
        yahoo: number;
    };
    high: number;
    low: number;
    avg: number;
    temp: number;
};
export type WeatherAPIResponse = {
    success: boolean;
    data: {
        _lat: number;
        _lng: number;
        current: WeatherAPIResponseDay;
        forecast: WeatherAPIResponseDay[];
    };
};
