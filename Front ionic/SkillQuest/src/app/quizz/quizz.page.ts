import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import * as jwt_decode from 'jwt-decode';

@Component({
  selector: 'app-quizz',
  templateUrl: './quizz.page.html',
  styleUrls: ['./quizz.page.scss'],
})
export class QuizzPage implements OnInit {
  resultat=0;
  score = 0;
  quiz: any;
  userId: any;
  selectedAnswers: { [key: string]: string } = {};
  message: string | null = null;
  chapiter: any;
  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      console.log(params);
      this.chapiter = params['chapiter'];
    });
    const apiUrl = 'http://localhost:5000/quiz/all';

    // Retrieve the token from local storage
    const token = localStorage.getItem('authToken');

    // Set up the headers, including the Authorization header with the token
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Bearer token format
      'Content-Type': 'application/json',
    });

    this.http.post(apiUrl, { chapiter: this.chapiter }, { headers }).subscribe(
      (response: any) => {
        // Handle the data returned from the backend
        console.log('Chapiters data received from server:', response);
        this.quiz = response;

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

  selectAnswer(questionId: string, answer: string) {
    console.log(answer);
    this.selectedAnswers[questionId] = answer;
  }

  submitQuiz() {
    this.quiz.forEach((question: any) => {
      if (this.selectedAnswers[question._id] === question.reponse) {
        this.score++;
      }
    });

    const totalQuestions = this.quiz.length;
    this.resultat=this.score/totalQuestions * 100;
    this.message = `You scored ${this.score} out of ${totalQuestions}`;
    this.showAlert('Resultat', this.message);
    this.saveResultat()
  }

  saveResultat() {
    const token = localStorage.getItem('authToken');

    if (token) {
      try {
        // Decode the token
        const decodedToken: any = jwt_decode.jwtDecode(token);

        // Assuming the user ID is stored in the 'id' field in the payload
        this.userId = decodedToken._id;

        console.log('User ID:', this.userId);
      } catch (error) {
        console.error('Error decoding token:', error);
      }
    } else {
      console.log('No token found');
    }

    const apiUrl = 'http://localhost:5000/resultat/';

    // Set up the headers, including the Authorization header with the token
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Bearer token format
      'Content-Type': 'application/json',
    });

    this.http.post(apiUrl, { chapiter: this.chapiter , user : this.userId , resultat : this.resultat }, { headers }).subscribe(
      (response: any) => {
        // Handle the data returned from the backend
        console.log('resultat data received from server:', response);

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
}
