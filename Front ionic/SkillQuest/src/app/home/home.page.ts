import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
})
export class HomePage implements OnInit {
  Courses: any;
  constructor(
    private router: Router,
    private http: HttpClient,
    private alertCtrl: AlertController
  ) {}
  ngOnInit() {
    // Backend API endpoint - replace with your actual endpoint
    const apiUrl = 'http://localhost:5000/cours/';

    // Retrieve the token from local storage
    const token = localStorage.getItem('authToken');

    // Set up the headers, including the Authorization header with the token
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Bearer token format
    });

    this.http.get(apiUrl, { headers }).subscribe(
      (response: any) => {
        // Handle the data returned from the backend
        console.log('Data received from server:', response);
        this.Courses = response;

        // Process or display the data as needed
        this.showAlert('Success', 'Course data retrieved successfully.');
      },
      (error) => {
        // Handle error response
        this.showAlert(
          'Error',
          'Failed to fetch Course data. Please try again.'
        );
      }
    );
  }
  async showAlert(header: string, message: string) {
    const alert = await this.alertCtrl.create({
      header,
      message,
      buttons: ['OK'],
    });
    await alert.present();
  }

  goToChapiters(courseId: string) {
    const data = { course: courseId };

    this.router.navigate(['/chapiters'], {
      queryParams: data,
    });
  }

  logout() {
    localStorage.removeItem('authToken');

// Redirect to login page or perform other actions
this.router.navigate(['/signin']);
  }
}
