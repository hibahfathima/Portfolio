import * as yup from 'yup';

export const contactSchema = yup.object().shape({
    name: yup
        .string()
        .min(2, 'Name must be at least 2 characters.')
        .required('Full Name is required.'),
    
    email: yup
        .string()
        .email('Please enter a valid email address.')
        .required('Email Address is required.'),
    
    mobile: yup
        .string()
        .matches(/^[0-9+\-() ]+$/, 'Please enter a valid mobile number (e.g. +91 9497335901).')
        .min(10, 'Mobile number must be at least 10 digits.')
        .required('Mobile Number is required.'),
    
    service: yup
        .string()
        .oneOf(
            ['Portfolio Website', 'Business Website', 'Landing Page', 'Other'], 
            'Please select a valid service from the dropdown.'
        )
        .required('Please select a service.'),
        
    message: yup
        .string()
        .max(1000, 'Message cannot exceed 1000 characters.')
});
