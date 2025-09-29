import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeoLocationService {

  constructor(private http: HttpClient) { }

  detectLocation(): Promise<GeolocationPosition> {
    return new Promise((resolve, reject) => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(resolve, reject);
      } else {
        reject('Geolocation is not supported by this browser.');
      }
    });
  }

  getCityName(lat: number, lon: number) {
    const url = `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`;
    const headers = new HttpHeaders({
      'User-Agent': 'pieba/1.0'  // Replace with your app name and version
    });
    return this.http.get(url, { headers }).toPromise()
      .then((response: any) => {
        if (response && response.address) {
          const city = response.address.city || response.address.town || response.address.village;
          return city || 'City not found';
        }
        throw new Error('Address not found in response');
      })
      .catch((error) => {
        console.error('Error during reverse geocoding with Nominatim:', error);
        throw error;  // Rethrow the error for further handling if necessary
      });
  }
}
