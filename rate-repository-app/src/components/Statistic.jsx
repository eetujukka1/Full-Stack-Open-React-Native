import { View, StyleSheet } from "react-native";
import Text from "./Text";
import theme from "../theme";
import { formatStatistic } from "../utils/formatStatistic";

const styles = StyleSheet.create({
  statistic: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center'
  }
});

const Statistic = ({ amount, text }) => {
  return (
    <View style={styles.statistic}>
      <Text fontWeight='bold'>
        {formatStatistic(amount)}
      </Text>
      <Text color='colorTextSecondary'>
        {text}
      </Text>
    </View>
  )
};

export default Statistic;