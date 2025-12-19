import * as yup from 'yup';

export const signinSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be 5 characters or more')
    .required('Username is required'),
  password: yup
    .string()
    .min(5, 'Password must be 5 characters or more')
    .required('Password is required'),
});

export const signupSchema = yup.object().shape({
  username: yup
    .string()
    .min(5, 'Username must be 5 characters or more')
    .max(30, 'Username must be 30 characters or less')
    .required('Username is required'),
  password: yup
    .string()
    .min(5, 'Password must be 5 characters or more')
    .max(30, 'Password must be 30 characters or less')
    .required('Password is required'),
  passwordConfirm: yup
    .string()
    .oneOf([yup.ref('password'), null], 'Password confirm must match')
    .required('Password confirm is required')
});


export const reviewSchema = yup.object().shape({
    ownerName: yup
      .string()
      .required('Repository owner name is required'),
    repositoryName: yup
      .string()
      .required('Repository name is required'),
    rating: yup
      .number('Must be a number')
      .min(0, 'Must be between 0-100')
      .max(100, 'Must be between 0-100')
      .integer('Must be an integer')
      .required('Rating is required'),
    text: yup
      .string()
});