import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { useToast } from '../hooks/use-toast';

const Login = () => {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const { toast } = useToast();
  const [mode, setMode] = useState('login'); // 'login' or 'register'
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (mode === 'register') {
      if (formData.password !== formData.confirmPassword) {
        toast({
          title: 'Error',
          description: 'Passwords do not match',
          variant: 'destructive'
        });
        setLoading(false);
        return;
      }

      const result = await register(formData.username, formData.email, formData.password);
      if (result.success) {
        toast({
          title: 'Success',
          description: 'Account created! Please login.'
        });
        setMode('login');
      } else {
        toast({
          title: 'Registration Failed',
          description: result.error,
          variant: 'destructive'
        });
      }
    } else {
      const result = await login(formData.username, formData.password);
      if (result.success) {
        toast({
          title: 'Welcome!',
          description: 'Login successful'
        });
        navigate('/characters');
      } else {
        toast({
          title: 'Login Failed',
          description: result.error,
          variant: 'destructive'
        });
      }
    }

    setLoading(false);
  };

  return (
    <div className=\"min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4\">
      <Card className=\"w-full max-w-md bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-amber-700\">
        <CardHeader className=\"text-center\">
          <h1 className=\"text-5xl font-bold text-amber-500 mb-2\" style={{ fontFamily: 'serif', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
            TIBIA 7.6
          </h1>
          <CardTitle className=\"text-2xl text-amber-400\">
            {mode === 'login' ? 'Login' : 'Create Account'}
          </CardTitle>
          <CardDescription className=\"text-gray-400\">
            {mode === 'login' ? 'Enter your credentials to play' : 'Register a new account'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className=\"space-y-4\">
            <div>
              <Label htmlFor=\"username\" className=\"text-gray-300\">Username</Label>
              <Input
                id=\"username\"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                required
                className=\"mt-2 bg-gray-700 border-gray-600 text-white\"
              />
            </div>

            {mode === 'register' && (
              <div>
                <Label htmlFor=\"email\" className=\"text-gray-300\">Email</Label>
                <Input
                  id=\"email\"
                  type=\"email\"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  className=\"mt-2 bg-gray-700 border-gray-600 text-white\"
                />
              </div>
            )}

            <div>
              <Label htmlFor=\"password\" className=\"text-gray-300\">Password</Label>
              <Input
                id=\"password\"
                type=\"password\"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                required
                className=\"mt-2 bg-gray-700 border-gray-600 text-white\"
              />
            </div>

            {mode === 'register' && (
              <div>
                <Label htmlFor=\"confirmPassword\" className=\"text-gray-300\">Confirm Password</Label>
                <Input
                  id=\"confirmPassword\"
                  type=\"password\"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  className=\"mt-2 bg-gray-700 border-gray-600 text-white\"
                />
              </div>
            )}

            <Button
              type=\"submit\"
              disabled={loading}
              className=\"w-full bg-amber-600 hover:bg-amber-500 text-white\"
            >
              {loading ? 'Please wait...' : (mode === 'login' ? 'Login' : 'Register')}
            </Button>

            <div className=\"text-center text-sm text-gray-400\">
              {mode === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <button
                    type=\"button\"
                    onClick={() => setMode('register')}
                    className=\"text-amber-400 hover:text-amber-300\"
                  >
                    Register here
                  </button>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <button
                    type=\"button\"
                    onClick={() => setMode('login')}
                    className=\"text-amber-400 hover:text-amber-300\"
                  >
                    Login here
                  </button>
                </>
              )}
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
