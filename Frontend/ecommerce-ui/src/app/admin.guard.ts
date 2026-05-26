import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = () => {

  const router = inject(Router);

  // CHECK IF RUNNING IN BROWSER
  if (typeof window !== 'undefined') {

    const isAdmin =
      localStorage.getItem('admin');

    if (isAdmin === 'true') {

      return true;

    }
  }

  router.navigate(['/admin-login']);

  return false;
};