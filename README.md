# React Auth Kit

A comprehensive React authentication system with built-in components for Login, Signup, Password Reset, and Dark Mode support.

## Features

- 🔐 Pre-built authentication components
- 🌓 Dark mode support
- 🎨 Customizable styles
- 🔄 Password reset flow
- 📱 Responsive design
- ⚡ Easy to integrate

## Installation

```bash
npm install react-auth-system-kit
# or
yarn add react-auth-system-kit
```

## Usage

```jsx
import { Login, Signup, ThemeProvider } from 'react-auth-kit';

function App() {
  const handleSuccess = (response) => {
    console.log('Authentication successful:', response);
  };

  const handleError = (error) => {
    console.error('Authentication failed:', error);
  };

  return (
    <ThemeProvider>
      <Login
        apiEndpoint="/api/login"
        redirectPath="/dashboard"
        onSuccess={handleSuccess}
        onError={handleError}
      />
    </ThemeProvider>
  );
}
```

## Components

### Login

```jsx
<Login
  redirectPath="/dashboard"     // Redirect path after successful login
  apiEndpoint="/api/login"      // API endpoint for login
  customFields={[]}            // Additional custom form fields
  styles={{}}                  // Custom styles
  onSuccess={handleSuccess}    // Success callback
  onError={handleError}        // Error callback
  showForgotPassword={true}    // Show/hide forgot password link
  showThemeToggle={true}      // Show/hide theme toggle
/>
```

### Signup

```jsx
<Signup
  redirectPath="/dashboard"     // Redirect path after successful signup
  apiEndpoint="/api/signup"     // API endpoint for signup
  customFields={[]}            // Additional custom form fields
  styles={{}}                  // Custom styles
  onSuccess={handleSuccess}    // Success callback
  onError={handleError}        // Error callback
  showLoginLink={true}         // Show/hide login link
  showThemeToggle={true}      // Show/hide theme toggle
/>
```

### ForgotPassword

```jsx
<ForgotPassword
  redirectPath="/login"        // Redirect path after password reset request
  apiEndpoint="/api/forgot-password" // API endpoint for password reset
  styles={{}}                  // Custom styles
  onSuccess={handleSuccess}    // Success callback
  onError={handleError}        // Error callback
  showLoginLink={true}         // Show/hide login link
  showThemeToggle={true}      // Show/hide theme toggle
/>
```

### PasswordReset

```jsx
<PasswordReset
  redirectPath="/login"        // Redirect path after password reset
  apiEndpoint="/api/reset-password" // API endpoint for password reset
  styles={{}}                  // Custom styles
  onSuccess={handleSuccess}    // Success callback
  onError={handleError}        // Error callback
  showThemeToggle={true}      // Show/hide theme toggle
/>
```

### ThemeProvider

```jsx
<ThemeProvider>
  {/* Your app components */}
</ThemeProvider>
```

## Hooks

### useAuth

```jsx
import { useAuth } from 'react-auth-kit';

function MyComponent() {
  const { handleAuthRequest, loading, error } = useAuth();

  const handleSubmit = async () => {
    try {
      const response = await handleAuthRequest({
        url: '/api/endpoint',
        method: 'POST',
        data: formData
      });
      // Handle success
    } catch (err) {
      // Handle error
    }
  };
}
```

### useTheme

```jsx
import { useTheme } from 'react-auth-kit';

function MyComponent() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button onClick={toggleTheme}>
      {theme === 'light' ? '🌙' : '☀️'}
    </button>
  );
}
```

## Customization

All components accept a `styles` prop for custom styling:

```jsx
const customStyles = {
  form: {
    backgroundColor: '#f5f5f5',
  },
  input: {
    borderRadius: '8px',
  },
  button: {
    backgroundColor: '#007bff',
  },
  link: {
    color: '#0056b3',
  },
  errorMessage: {
    color: '#dc3545',
  },
  successMessage: {
    color: '#28a745',
  },
};
```

## License

ATT Software
