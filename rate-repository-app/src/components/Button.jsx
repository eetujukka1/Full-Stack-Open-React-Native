import { Pressable, StyleSheet } from "react-native";
import Text from "./Text";
import theme from "../theme";

const styles = StyleSheet.create({
  input: {
    display: 'flex',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  button: {
    backgroundColor: theme.colors.primary,
  },
  colorError: {
    backgroundColor: theme.colors.error,
  },
})

const Button = ({ onPress, children, color }) => {
  return (
    <Pressable onPress={onPress} style={[styles.input, styles.button, color === 'error' && styles.colorError]}>
      <Text color='background'>{children}</Text>
    </Pressable>
  )
};

export default Button;