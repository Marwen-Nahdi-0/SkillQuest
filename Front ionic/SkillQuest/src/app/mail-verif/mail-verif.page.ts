import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-mail-verif',
  templateUrl: './mail-verif.page.html',
  styleUrls: ['./mail-verif.page.scss'],
})
export class MailVerifPage implements OnInit {

  verificationCode: string = '';  // Model for holding the input value
  user:any;
  constructor(private http: HttpClient, private alertCtrl: AlertController ,private router: Router,private route: ActivatedRoute) {}
  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      console.log(params);
      this.user = JSON.parse(params['user']);
    });
  }
  
  submitVerificationCode() {
    if (this.verificationCode.trim().length === 0) {
      this.showAlert('Error', 'Please enter the verification code.');
      return;
    }

    // Mock endpoint - replace with your actual backend API
    const verificationApiUrl = 'http://localhost:5000/auth/validateur';
    console.log(this.user.email);

    this.http.post(verificationApiUrl, { code: this.verificationCode, email:this.user.email })
      .subscribe(
        (response: any) => {
          if (response) {
            this.showAlert('Success', 'Your email has been verified successfully.');
            this.signup();
            // Redirect or take further action
          } else {
            this.showAlert('Error', 'Invalid verification code.');
            this.router.navigate(['/signup']);
          }
        },
        (error) => {
          this.showAlert('Error', 'There was an error verifying your code. Please try again.');
        }
      );
  }

  async signup()  {
  
    // Mock endpoint - replace with your actual backend API
    const signupApiUrl = 'http://localhost:5000/user/create';
    console.log(this.user);
  
    this.http.post(signupApiUrl, this.user)
      .subscribe(
        (response: any) => {
          if (response) {
            
            console.log(response.message);
            
            this.showAlert('Success', 'You have successfully signed up.');
            this.router.navigate(['/signin']);
            // Further action, like redirecting or navigating to a different page
          } else {
            this.showAlert('Error', 'Invalid email or password.');
          }
        },
        (error) => {
          this.showAlert('Error', 'There was an error during sign up. Please try again.' + error.message);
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
