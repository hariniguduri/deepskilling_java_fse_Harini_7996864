import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Hardcoded to true for now — in a real app this would check a JWT / session.
  isLoggedIn = true;
}
