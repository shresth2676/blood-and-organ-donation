import { User } from '@/types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

interface LoginCredentials {
  email: string;
  password: string;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  role: 'donor' | 'recipient' | 'hospital' | 'ngo';
}

class AuthService {
  private currentUser: User | null = null;
  private isAuthenticated = false;

  private getToken(): string | null {
    return localStorage.getItem('token');
  }

  private setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  async login(credentials: LoginCredentials): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        this.setToken(data.token);
        this.currentUser = {
          id: data.user.id.toString(),
          email: data.user.email,
          name: data.user.name,
          role: data.user.user_type as 'donor' | 'recipient' | 'hospital' | 'admin',
          createdAt: new Date(data.user.created_at),
        };
        this.isAuthenticated = true;
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        return { success: true, user: this.currentUser };
      }

      return { success: false, error: data.error || 'Login failed' };
    } catch (error) {
      return { success: false, error: 'Network error. Please check if the backend is running.' };
    }
  }

  async signup(data: SignupData): Promise<{ success: boolean; user?: User; error?: string }> {
    try {
      // Map frontend roles to backend user_type
      const userTypeMap: Record<string, string> = {
        'donor': 'donor',
        'recipient': 'recipient',
        'hospital': 'admin', // or create a hospital type in backend
        'ngo': 'admin',
      };

      const signupPayload = {
        name: data.name,
        email: data.email,
        password: data.password,
        user_type: userTypeMap[data.role] || 'donor',
      };

      const response = await fetch(`${API_BASE_URL}/register`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(signupPayload),
      });

      const result = await response.json();

      if (response.ok && result.token) {
        this.setToken(result.token);
        this.currentUser = {
          id: result.user.id.toString(),
          email: result.user.email,
          name: result.user.name,
          role: result.user.user_type as 'donor' | 'recipient' | 'hospital' | 'admin',
          createdAt: new Date(result.user.created_at),
        };
        this.isAuthenticated = true;
        localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
        return { success: true, user: this.currentUser };
      }

      return { success: false, error: result.error || 'Signup failed' };
    } catch (error) {
      return { success: false, error: 'Network error. Please check if the backend is running.' };
    }
  }

  logout(): void {
    this.currentUser = null;
    this.isAuthenticated = false;
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
  }

  getCurrentUser(): User | null {
    if (!this.currentUser) {
      const stored = localStorage.getItem('currentUser');
      if (stored) {
        this.currentUser = JSON.parse(stored);
        this.isAuthenticated = true;
      }
    }
    return this.currentUser;
  }

  isLoggedIn(): boolean {
    return this.isAuthenticated || (!!localStorage.getItem('currentUser') && !!this.getToken());
  }

  // Helper to make authenticated API requests
  async fetchWithAuth(url: string, options: RequestInit = {}): Promise<Response> {
    const token = this.getToken();
    const headers = new Headers(options.headers || {});
    headers.set('Content-Type', 'application/json');
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return fetch(`${API_BASE_URL}${url}`, {
      ...options,
      headers,
    });
  }

  // Mock AI eligibility check
  async checkDonorEligibility(medicalHistory: string[], lastDonationDate?: Date): Promise<{
    eligible: boolean;
    reasons: string[];
    aiScore: number;
  }> {
    // Mock AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const reasons: string[] = [];
    let eligible = true;
    let aiScore = 0.95;

    // Mock eligibility rules
    if (lastDonationDate && new Date().getTime() - lastDonationDate.getTime() < 56 * 24 * 60 * 60 * 1000) {
      eligible = false;
      reasons.push('Must wait 56 days between blood donations');
      aiScore -= 0.3;
    }

    if (medicalHistory.some(condition => condition.toLowerCase().includes('hepatitis'))) {
      eligible = false;
      reasons.push('Medical history contains disqualifying conditions');
      aiScore -= 0.5;
    }

    if (eligible) {
      reasons.push('All eligibility criteria met');
      reasons.push('AI recommends as excellent donor candidate');
    }

    return { eligible, reasons, aiScore: Math.max(0, aiScore) };
  }
}

export const authService = new AuthService();