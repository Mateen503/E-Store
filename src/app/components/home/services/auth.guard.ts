import { CanActivateFn } from '@angular/router';
import { UserService } from '../services/user/user.service';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { tap } from 'rxjs';

export const authGuard: CanActivateFn = (route, state) => {
  const userService = inject(UserService);
  const router = inject(Router);
  return userService.isUserAuthenticated$.pipe(
    map((isAuthenticated)=> isAuthenticated ? true : router.createUrlTree(['/home/login']))
  );
};
