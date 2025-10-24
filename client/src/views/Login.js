import React from 'react';
import { Formik, Form } from 'formik';
import { TextField, Button, Card, CardContent } from '@mui/material';
import { LockOutlined } from '@mui/icons-material';
import { message } from 'antd';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();

  const handleLogin = async (values, { setSubmitting }) => {
    try {
      // ✅ POST request to your backend
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // Important for cookie-based auth
        body: JSON.stringify({
          email: values.email,
          password: values.password,
        }),
      });

      const data = await response.json();

      if (response.status === 200) {
        message.success('Login Successful');
        setSubmitting(false);
        navigate('/dashboard'); // navigate after successful login
      } else {
        message.error(data.message || 'Invalid Credentials');
        setSubmitting(false);
      }
    } catch (err) {
      console.error(err);
      message.error('Something went wrong!');
      setSubmitting(false);
    }
  };

  return (
    <div className="p-4 h-[70vh] w-[100%] flex flex-col justify-center items-center">
      <Card className="card w-[80%] text-center md:w-[30%]">
        <CardContent>
          <div className="mb-3">
            <LockOutlined color="primary" fontSize="large" />
          </div>

          <Formik
            initialValues={{ email: '', password: '' }}
            onSubmit={handleLogin}
          >
            {({ isSubmitting, handleChange, values }) => (
              <Form>
                <TextField
                  size="small"
                  type="email"
                  name="email"
                  placeholder="Your email*"
                  onChange={handleChange}
                  value={values.email}
                  variant="outlined"
                  margin="normal"
                  fullWidth
                  required
                />
                <TextField
                  size="small"
                  type="password"
                  name="password"
                  placeholder="Password"
                  onChange={handleChange}
                  value={values.password}
                  variant="outlined"
                  margin="normal"
                  fullWidth
                  required
                />
                <Button
                  type="submit"
                  size="small"
                  variant="contained"
                  color="primary"
                  style={{ backgroundColor: '#1e2950', marginTop: '15px' }}
                  disabled={isSubmitting}
                  fullWidth
                >
                  Log in
                </Button>
              </Form>
            )}
          </Formik>

          <p className="mt-2">
            Don't have an account? <a href="/signup">Sign Up</a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default Login;
