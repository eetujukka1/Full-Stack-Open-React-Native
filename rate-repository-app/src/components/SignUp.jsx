import Text from './Text';
import { View, StyleSheet, TextInput } from 'react-native';
import { useFormik } from 'formik';
import { signupSchema } from '../schemas';
import useSignIn from '../hooks/useSignIn';
import useSignUp from '../hooks/useSignUp';

import theme from '../theme';
import { useNavigate } from 'react-router-native';
import Button from './Button';
import FormContainer from './FormContainer';

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: theme.colors.backgroundMain,
    display: 'flex',
    flexDirection: 'column'
  },
  input: {
    display: 'flex',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  textInput: {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: theme.colors.textSecondary,
  },
  borderError: {
    borderColor: theme.colors.error,
  }
});

export const SignUpContainer = ({ onSubmit }) => {
  const initialValues = {
    username: '',
    password: '',
    passwordConfirm: ''
  };

  const formik = useFormik({
    initialValues,
    validationSchema: signupSchema,
    onSubmit,
  });
  
  return (
    <FormContainer>
      <TextInput
        placeholder='Username'
        value={formik.values.username}
        onChangeText={formik.handleChange('username')}
        style={[
          styles.textInput,
          styles.input,
          formik.touched.username && formik.errors.username && styles.borderError
        ]}
      />
      {formik.touched.username && formik.errors.username && (
        <Text color='error'>{formik.errors.username}</Text>
      )}
      <TextInput
        secureTextEntry placeholder='Password'
        onChangeText={formik.handleChange('password')}
        value={formik.values.password}
        style={[
          styles.textInput,
          styles.input,
          formik.touched.password && formik.errors.password && styles.borderError
        ]}
      />
      {formik.touched.password && formik.errors.password && (
        <Text color='error'>{formik.errors.password}</Text>
      )}
      <TextInput
        secureTextEntry placeholder='Password confirm'
        onChangeText={formik.handleChange('passwordConfirm')}
        value={formik.values.passwordConfirm}
        style={[
          styles.textInput,
          styles.input,
          formik.touched.passwordConfirm && formik.errors.passwordConfirm && styles.borderError
        ]}
      />
      {formik.touched.passwordConfirm && formik.errors.passwordConfirm && (
        <Text color='error'>{formik.errors.passwordConfirm}</Text>
      )}
      <Button onPress={formik.handleSubmit}>Sign Up</Button>
    </FormContainer>
  );
};

const SignUp = () => {
  const [signIn] = useSignIn();
  const [signUp] = useSignUp();
  const navigate = useNavigate();
  
  const onSubmit = async (values) => {
    const { username, password } = values;

    try {
      const { signUpData } = await signUp({ username, password });
      console.log('Sign in successful:', signUpData);
      const { signIpData } = await signIn({ username, password });
      console.log('Sign in successful:', signIpData);
      navigate('/');
    } catch (e) {
      console.log('Sign in error:', e);
    }
  };
  return (
    <SignUpContainer onSubmit={onSubmit}/>
  )
};

export default SignUp;