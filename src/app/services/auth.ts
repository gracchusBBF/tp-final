import { Injectable, signal } from '@angular/core';

export interface UserData {
  username: string;
  password: string;
}

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private readonly LS_USER_KEY = 'userData';
  private readonly SS_USERNAME_KEY = 'username';
  private readonly SS_CONNECTED_KEY = 'isConnected';

  // État réactif (consommé par le Header, etc.)
  readonly isConnected = signal<boolean>(this.readIsConnectedFromSession());
  readonly username = signal<string>(this.readUsernameFromSession());

  register(user: UserData): void {
    localStorage.setItem(this.LS_USER_KEY, JSON.stringify(user));
    this.setSession(user.username, true);
  }

  login(user: UserData): boolean {
    const stored = this.getStoredUser();
    if (!stored) {
      this.setSession('', false);
      return false;
    }

    const ok = stored.username === user.username && stored.password === user.password;
    this.setSession(ok ? user.username : '', ok);
    return ok;
  }

  logout(): void {
    this.setSession('', false);
  }

  // -------------------------
  // Helpers
  // -------------------------
  private getStoredUser(): UserData | null {
    const raw = localStorage.getItem(this.LS_USER_KEY);
    if (!raw) return null;

    try {
      return JSON.parse(raw) as UserData;
    } catch {
      return null;
    }
  }

  private setSession(username: string, isConnected: boolean): void {
    sessionStorage.setItem(this.SS_USERNAME_KEY, username);
    sessionStorage.setItem(this.SS_CONNECTED_KEY, String(isConnected));

    // On met à jour l'état réactif => le Header se met à jour tout seul
    this.username.set(username);
    this.isConnected.set(isConnected);
  }

  private readIsConnectedFromSession(): boolean {
    return sessionStorage.getItem(this.SS_CONNECTED_KEY) === 'true';
  }

  private readUsernameFromSession(): string {
    return sessionStorage.getItem(this.SS_USERNAME_KEY) ?? '';
  }
}
