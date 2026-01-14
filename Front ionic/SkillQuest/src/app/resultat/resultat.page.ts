import { Component, OnInit } from '@angular/core';
import * as jwt_decode from 'jwt-decode';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-resultat',
  templateUrl: './resultat.page.html',
  styleUrls: ['./resultat.page.scss'],
})
export class ResultatPage implements OnInit {

  userId :any;
  resultat:any;
  constructor(private http: HttpClient ,private router: Router) { }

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
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`, // Bearer token format
      'Content-Type': 'application/json',
    });
    this.http.post(`http://localhost:5000/resultat/`,{user : this.userId}  ,{headers})  
      .subscribe((data: any) => {
        this.resultat = data;
        console.log(this.resultat)
      });

      
  }

  navigateToHome(){
    this.router.navigate(["/"]);
    }

}
