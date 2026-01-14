import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';


@Component({
  selector: 'app-chapiters',
  templateUrl: './chapiters.page.html',
  styleUrls: ['./chapiters.page.scss'],
})
export class ChapitersPage implements OnInit {
  chapiters:any;
  course:any="";
  constructor(private route: ActivatedRoute,  private router: Router,
    private http: HttpClient,
    private alertCtrl: AlertController) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      console.log(params);
       this.course =  params['course'];
    });
    const apiUrl = 'http://localhost:5000/chapiter/all';

    // Retrieve the token from local storage
    const token = localStorage.getItem('authToken');

    // Set up the headers, including the Authorization header with the token
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Bearer token format
      'Content-Type': 'application/json',
    });

  

    this.http.post(apiUrl, { cours:  this.course }, { headers }).subscribe(
      (response: any) => {
        // Handle the data returned from the backend
        console.log('Chapiters data received from server:', response);
        this.chapiters = response;

        // Process or display the data as needed
        this.showAlert('Success', 'Chapters data retrieved successfully.');
      },
      (error) => {
        // Handle error response
        this.showAlert(
          'Error',
          'Failed to fetch Chapters data. Please try again.'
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

  goToquizz(chapiterId: string) {
    const data = { chapiter: chapiterId };

    this.router.navigate(['/quizz'], {
      queryParams: data,
    });
  }
}
