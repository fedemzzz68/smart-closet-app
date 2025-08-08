"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets } from "lucide-react";
import { Weather } from "@/types/outfit";

export function WeatherBanner() {
  const [weather, setWeather] = useState<Weather | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWeather();
  }, []);

  const fetchWeather = async () => {
    try {
      // Mock weather data for now
      const mockWeather: Weather = {
        temp: 22,
        feelsLike: 24,
        humidity: 65,
        rain: false,
        wind: 12,
        description: "Partly cloudy",
        icon: "partly-cloudy",
      };
      
      setWeather(mockWeather);
    } catch (error) {
      console.error('Error fetching weather:', error);
    } finally {
      setLoading(false);
    }
  };

  const getWeatherIcon = (description: string, rain: boolean) => {
    if (rain) return CloudRain;
    if (description.includes('cloud')) return Cloud;
    return Sun;
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="p-6">
          <div className="animate-pulse space-y-4">
            <div className="h-6 bg-muted rounded w-1/3"></div>
            <div className="h-12 bg-muted rounded w-1/2"></div>
            <div className="flex space-x-4">
              <div className="h-8 bg-muted rounded w-20"></div>
              <div className="h-8 bg-muted rounded w-20"></div>
              <div className="h-8 bg-muted rounded w-20"></div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!weather) return null;

  const WeatherIcon = getWeatherIcon(weather.description, weather.rain);

  return (
    <Card className="bg-gradient-to-r from-background to-background/80 border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-full bg-primary/10">
              <WeatherIcon className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="text-2xl font-bold">{weather.temp}°C</h3>
              <p className="text-muted-foreground capitalize">
                {weather.description}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="flex items-center space-x-1">
              <Thermometer className="h-3 w-3" />
              <span>Feels {weather.feelsLike}°C</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Droplets className="h-3 w-3" />
              <span>{weather.humidity}%</span>
            </Badge>
            <Badge variant="outline" className="flex items-center space-x-1">
              <Wind className="h-3 w-3" />
              <span>{weather.wind} km/h</span>
            </Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}