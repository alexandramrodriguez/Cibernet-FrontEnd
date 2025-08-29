import { Injectable } from '@angular/core';
import { User } from '../model/user';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  currentUser: User | null = null;

  constructor() { }

  // 🔹 Fake login: cualquier usuario y pass funciona
  login(user: User): Observable<User> {
    const fakeUser: User = {
      id: 1,
      username: user.username,
      firstName: "Demo",
      lastName: "User",
      email: "demo@demo.com"
    };
    this.currentUser = fakeUser;
    return of(fakeUser); // simulamos la respuesta
  }

  // 🔹 Fake listado de usuarios
  getUsers(): Observable<User[]> {
    const fakeUsers: User[] = [
      { id: 1, username: "demo1", firstName: "Demo", lastName: "Uno", email: "demo1@demo.com" },
      { id: 2, username: "demo2", firstName: "Demo", lastName: "Dos", email: "demo2@demo.com" }
    ];
    return of(fakeUsers);
  }
}
