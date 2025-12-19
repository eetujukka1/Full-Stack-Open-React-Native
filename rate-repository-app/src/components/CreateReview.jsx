import Text from './Text';
import { View, StyleSheet, TextInput } from 'react-native';
import Button from './Button';
import FormContainer from './FormContainer';
import theme from '../theme';
import { reviewSchema } from '../schemas';
import { useFormik } from 'formik';
import { useNavigate } from 'react-router-native';
import useCreateReview from '../hooks/useCreateReview';

const styles = StyleSheet.create({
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

const CreateReview = () => {
  const [createReview] = useCreateReview();
  const navigate = useNavigate();
  
  const initialValues = {
    ownerName: '',
    rating: '',
    repositoryName: '',
    text: ''
  };

  const onSubmit = async (values) => {
    const {
      ownerName,
      rating,
      repositoryName,
      text
    } = values;

    try {
      const { data } = await createReview({ 
        ownerName,
        rating,
        repositoryName,
        text
       });
      console.log('Added review:', data);
      navigate(`/${data.createReview.repositoryId}`);
    } catch (e) {
      console.log('Error in adding review:', e);
    }
  };

  const formik = useFormik({
    initialValues,
    validationSchema: reviewSchema,
    onSubmit
  });

  return (
    <FormContainer>
      <TextInput
        placeholder='Repository owner name'
        value={formik.values.ownerName}
        onChangeText={formik.handleChange('ownerName')}
        style={[
          styles.input,
          styles.textInput,
          formik.touched.ownerName && formik.errors.ownerName && styles.borderError
        ]}
      />
      {formik.touched.ownerName && formik.errors.ownerName && (
        <Text color='error'>{formik.errors.ownerName}</Text>
      )}
      <TextInput
        placeholder='Repository name'
        value={formik.values.repositoryName}
        onChangeText={formik.handleChange('repositoryName')}
        style={[
          styles.input,
          styles.textInput,
          formik.touched.repositoryName && formik.errors.repositoryName && styles.borderError
        ]}
      />
      {formik.touched.repositoryName && formik.errors.repositoryName && (
        <Text color='error'>{formik.errors.repositoryName}</Text>
      )}
      <TextInput
        placeholder='Rating between 0 and 100'
        value={formik.values.rating}
        onChangeText={formik.handleChange('rating')}
        inputMode='numeric'
        style={[
          styles.input,
          styles.textInput,
          formik.touched.rating && formik.errors.rating && styles.borderError
        ]}
      />
      {formik.touched.rating && formik.errors.rating && (
        <Text color='error'>{formik.errors.rating}</Text>
      )}
      <TextInput
        multiline
        placeholder='Review'
        value={formik.values.text}
        onChangeText={formik.handleChange('text')}
        style={[
          styles.input,
          styles.textInput,
          formik.touched.text && formik.errors.text && styles.borderError
        ]}
      />
      {formik.touched.text && formik.errors.text && (
        <Text color='error'>{formik.errors.text}</Text>
      )}
      <Button onPress={formik.handleSubmit}>Create a review</Button>
    </FormContainer>
  )
};

export default CreateReview;