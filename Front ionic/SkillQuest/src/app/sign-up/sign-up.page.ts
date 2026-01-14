import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AlertController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.page.html',
  styleUrls: ['./sign-up.page.scss'],
})
export class SignUpPage implements OnInit {
  user = new class users {
    email: string | undefined;          
    name: string | undefined;           
    classe: string | undefined;       
    university: string | undefined;     
    password: string | undefined;  
    
  }
  
  constructor(private http: HttpClient, private alertCtrl: AlertController ,private router: Router) { }

  ngOnInit() {
  }
  
  sendmail(){
    const sendEmailApiUrl = 'http://localhost:5000/auth/mail';  // Send a request to the backend with the email
  this.http.post(sendEmailApiUrl, { email: this.user.email })
    .subscribe(
      (response: any) => {
        if (response) {  // Assuming your backend sends a `success` field in the response
          this.showAlert('Success', 'An email has been sent successfully.');
          const data = { user: JSON.stringify(this.user) };
          // Redirect or take further action
          this.router.navigate(['/mail'], {
            queryParams: data,
          }); // You can redirect to a success page if needed
        } else {
          this.showAlert('Error', 'Failed to send email. Please try again.');
        }
      },
      (error) => {
        this.showAlert('Error', 'There was an error sending the email. Please try again.');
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
