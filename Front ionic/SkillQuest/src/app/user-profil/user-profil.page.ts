import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import * as jwt_decode from 'jwt-decode';



@Component({
  selector: 'app-user-profil',
  templateUrl: './user-profil.page.html',
  styleUrls: ['./user-profil.page.scss'],
})
export class UserProfilPage implements OnInit {
  user: any = {};
  userId:any;  // Object to store user details

  constructor(private http: HttpClient) {}

  ngOnInit() {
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
    // Fetch user data (example with hardcoded user ID)
    this.http.get(`http://localhost:5000/user/`+this.userId)  
      .subscribe((data: any) => {
        this.user = data;
      });
  }


}
