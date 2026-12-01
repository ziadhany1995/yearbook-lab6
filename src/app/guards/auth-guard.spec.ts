import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import {
  provideRouter, Router, UrlTree,
  ActivatedRouteSnapshot, RouterStateSnapshot
} from '@angular/router';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { firstValueFrom, of, Observable } from 'rxjs';
import { authGuard } from './auth-guard';
import { AuthService } from '../services/auth';

describe('authGuard', () => {
  const fakeAuth = {
    currentUser: signal<{ email: string } | null>(null),
    checkSession: vi.fn()
  };

  beforeEach(() => {
    fakeAuth.currentUser.set(null);
    fakeAuth.checkSession.mockReset();

    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: fakeAuth }
      ]
    });
  });

  function runGuard() {
    return TestBed.runInInjectionContext(() =>
      authGuard(
        {} as ActivatedRouteSnapshot,
        {} as RouterStateSnapshot
      )
    );
  }

  it('allows a signed-in user', () => {
    fakeAuth.currentUser.set({ email: 'student@giu.de' });

    expect(runGuard()).toBe(true);
    expect(fakeAuth.checkSession).not.toHaveBeenCalled();
  });

  it('allows a valid session', async () => {
    fakeAuth.checkSession.mockReturnValue(of(true));

    const result = await firstValueFrom(
      runGuard() as Observable<boolean | UrlTree>
    );

    expect(result).toBe(true);
    expect(fakeAuth.checkSession).toHaveBeenCalled();
  });

  it('redirects an unauthenticated user', async () => {
    fakeAuth.checkSession.mockReturnValue(of(false));

    const result = await firstValueFrom(
      runGuard() as Observable<boolean | UrlTree>
    );

    const router = TestBed.inject(Router);

    expect(router.serializeUrl(result as UrlTree))
      .toBe('/login');
  });
});
