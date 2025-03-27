import { ReactNode } from 'react';

interface AuthProps {
  redirectPath?: string;
  styles?: {
    form?: React.CSSProperties;
    input?: React.CSSProperties;
    button?: React.CSSProperties;
    link?: React.CSSProperties;
    errorMessage?: React.CSSProperties;
    successMessage?: React.CSSProperties;
  };
  apiEndpoint?: string;
  onSuccess?: (response: any) => void;
  onError?: (error: string) => void;
  showThemeToggle?: boolean;
  children?: ReactNode;
}

interface LoginProps extends AuthProps {
  customFields?: Array<{
    name: string;
    [key: string]: any;
  }>;
  showForgotPassword?: boolean;
}

interface SignupProps extends AuthProps {
  customFields?: Array<{
    name: string;
    [key: string]: any;
  }>;
  showLoginLink?: boolean;
}

interface ForgotPasswordProps extends AuthProps {
  showLoginLink?: boolean;
}

interface PasswordResetProps extends AuthProps {}

interface ThemeContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

interface UseAuthReturn {
  loading: boolean;
  error: string | null;
  handleAuthRequest: (params: {
    url: string;
    method?: string;
    data?: any;
  }) => Promise<any>;
  clearToken: () => void;
}

export function Login(props: LoginProps): JSX.Element;
export function Signup(props: SignupProps): JSX.Element;
export function ForgotPassword(props: ForgotPasswordProps): JSX.Element;
export function PasswordReset(props: PasswordResetProps): JSX.Element;
export function ThemeProvider({ children }: { children: ReactNode }): JSX.Element;
export function useTheme(): ThemeContextType;
export function useAuth(): UseAuthReturn;