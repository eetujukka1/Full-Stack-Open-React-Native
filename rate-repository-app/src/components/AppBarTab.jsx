import { Pressable, StyleSheet } from "react-native";
import Text from "./Text";
import { Link } from "react-router-native";

const styles = StyleSheet.create({
  item: {
    flexGrow: 1,
    paddingHorizontal: 12,
  }
});

const AppBarTab = ({ text, to }) => {
  return (
    <Pressable style={styles.item}>
      <Link to={to}>
        <Text fontSize='heading' fontWeight='bold' color='background'>{text}</Text>
      </Link>
    </Pressable>
  );
};

export default AppBarTab;