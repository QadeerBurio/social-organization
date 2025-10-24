import React, { useState } from 'react';
import { useFormik } from 'formik';
import {
  TextField,
  Button,
  Card,
  CardContent,
  InputAdornment,
  IconButton
} from '@mui/material';
import {
  AccountCircleRounded as AccountIcon,
  LocalPhoneRounded as PhoneIcon,
  LocationOnRounded as LocationIcon,
  EmailRounded as EmailIcon,
  LockRounded as LockIcon,
  Visibility,
  VisibilityOff
} from '@mui/icons-material';
import * as Yup from 'yup';
import { useNavigate } from "react-router-dom";
import { message } from 'antd';

function SignUp() {
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const togglePassword = () => setShowPassword(!showPassword);
  const toggleConfirm = () => setShowConfirm(!showConfirm);

  const formik = useFormik({
    initialValues: {
      fullname: "",
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmPassword: "",
    },
    validationSchema: Yup.object().shape({
      fullname: Yup.string()
        .max(25, 'Must be 25 characters or less')
        .required('Required'),
      address: Yup.string().required('Required'),
      phone: Yup.string()
        .matches(/^[0-9]{11}$/, 'Must be exactly 11 digits')
        .required('Required'),
      email: Yup.string().email('Invalid email address').required('Required'),
      password: Yup.string()
        .required('Password is required')
        .min(8, 'Must be 8 characters or greater')
        .matches(
          /^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*#?&])/,
          'Must contain 1 uppercase, 1 lowercase, 1 number, and 1 special character'
        ),
      confirmPassword: Yup.string()
        .oneOf([Yup.ref('password'), null], 'Passwords must match')
        .required('Required'),
    }),

    onSubmit: async (values, { resetForm }) => {
      try {
        const res = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // Important to handle cookies
          body: JSON.stringify(values),
        });

        if (!res.ok) {
          message.error("Email or phone already registered!");
          return;
        }

        message.success("Registered successfully!");
        resetForm();
        navigate("/login"); // redirect to login
      } catch (error) {
        console.error("Signup error:", error);
        message.error("Something went wrong. Try again later.");
      }
    },
  });

  return (
    <div className="p-4 h-[100vh] flex justify-center items-center">
      <Card className="w-[90%] md:w-[30%] text-center shadow-lg">
        <CardContent>
          <p className="font-bold text-xl mb-4">Sign Up</p>

          {/* Full Name */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccountIcon />
                </InputAdornment>
              ),
            }}
            size="small"
            label="Full Name / NGO Name*"
            name="fullname"
            fullWidth
            margin="normal"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.fullname}
            error={formik.touched.fullname && Boolean(formik.errors.fullname)}
            helperText={formik.touched.fullname && formik.errors.fullname}
          />

          {/* Phone */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <PhoneIcon />
                </InputAdornment>
              ),
            }}
            size="small"
            label="Phone*"
            name="phone"
            fullWidth
            margin="normal"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.phone}
            error={formik.touched.phone && Boolean(formik.errors.phone)}
            helperText={formik.touched.phone && formik.errors.phone}
          />

          {/* Address */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LocationIcon />
                </InputAdornment>
              ),
            }}
            size="small"
            label="Address*"
            name="address"
            fullWidth
            margin="normal"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.address}
            error={formik.touched.address && Boolean(formik.errors.address)}
            helperText={formik.touched.address && formik.errors.address}
          />

          {/* Email */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <EmailIcon />
                </InputAdornment>
              ),
            }}
            size="small"
            label="Email*"
            name="email"
            type="email"
            fullWidth
            margin="normal"
            onBlur={formik.handleBlur}
            onChange={formik.handleChange}
            value={formik.values.email}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />

          {/* Password */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={togglePassword}>
                    {showPassword ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            size="small"
            label="Password*"
            name="password"
            type={showPassword ? "text" : "password"}
            fullWidth
            margin="normal"
            onChange={formik.handleChange}
            value={formik.values.password}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
          />

          {/* Confirm Password */}
          <TextField
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={toggleConfirm}>
                    {showConfirm ? <Visibility /> : <VisibilityOff />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            size="small"
            label="Confirm Password*"
            name="confirmPassword"
            type={showConfirm ? "text" : "password"}
            fullWidth
            margin="normal"
            onChange={formik.handleChange}
            value={formik.values.confirmPassword}
            error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
            helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
          />

          <Button
            fullWidth
            variant="contained"
            size="medium"
            onClick={formik.handleSubmit}
            sx={{ mt: 2, bgcolor: "#1e2950", "&:hover": { bgcolor: "#10172a" } }}
          >
            Sign Up
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export default SignUp;
