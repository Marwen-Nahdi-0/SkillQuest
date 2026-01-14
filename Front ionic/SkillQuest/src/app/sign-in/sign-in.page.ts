import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';

@Component({
  selector: 'app-sign-in',
  templateUrl: './sign-in.page.html',
  styleUrls: ['./sign-in.page.scss'],
})
export class SignInPage implements OnInit {
  isLoading = false;
  email ="";
  password="";
  constructor(private router: Router,private http: HttpClient, private alertCtrl: AlertController) {}

  ngOnInit() {}

  showLoading() {
    this.isLoading = true;

    // Simulate a network request or a delay
    setTimeout(() => {
      this.isLoading = false;
    }, 3000); // Loading will be shown for 3 seconds
  }
 

  async signIn()  {
    if (this.email.trim().length === 0 || this.password.trim().length === 0) {
      this.showAlert('Error', 'Please enter both email and password.');
      return;
    }
  
    // Mock endpoint - replace with your actual backend API
    const signInApiUrl = 'http://localhost:5000/auth/login';
  
    this.http.post(signInApiUrl, { email: this.email, password: this.password })
      .subscribe(
        (response: any) => {
          if (response) {
            // Take the user data (e.g., token, user info) from the response
            const token = response.token; // Assuming the token is returned



            // Assuming user data is returned
            // Store the token in local storage for later use
            localStorage.setItem('authToken', token);

            // You can store other user info or handle it as needed
            console.log(response.message);
            
            this.showAlert('Success', 'You have successfully signed in.');
            this.router.navigate(['/']);
            // Further action, like redirecting or navigating to a different page
          } else {
            this.showAlert('Error', 'Invalid email or password.');
          }
        },
        (error) => {
          this.showAlert('Error', 'There was an error during sign in. Please try again.' + error);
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


}
