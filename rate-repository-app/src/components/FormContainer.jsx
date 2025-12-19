import { View, StyleSheet } from 'react-native';

import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: theme.colors.backgroundMain,
    display: 'flex',
    flexDirection: 'column'
  }
});

const FormContainer = ({ children }) => {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
};

export default FormContainer