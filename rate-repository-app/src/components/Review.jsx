import { View, Image, StyleSheet } from "react-native";
import Text from "./Text";

import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    padding: 14,
    backgroundColor: theme.colors.backgroundMain,
  },
  actions: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start',
    width: '100%',
    justifyContent: 'space-evenly',
  },
  data: {
    padding: 14,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-start'
  },
  rating: {
    borderColor: theme.colors.primary,
    borderWidth: 2,
    borderRadius: 50,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  infoColumn: {
    marginLeft: 10,
    flexShrink: 1
  }
});

const Review = ({ review, children }) => {
  return (
    <View style={styles.container}>
      <View style={styles.data}>
        <View style={styles.rating}>
          <Text fontWeight='bold' color='primary'>{review.rating}</Text>
        </View>
        <View style={styles.infoColumn}>
          <Text fontWeight='bold'>{review.repository?.fullName || review.user.username}</Text>
          <Text color='textSecondary'>{new Date(review.createdAt).toLocaleDateString('en-GB')}</Text>
          <Text>{review.text}</Text>
        </View>
      </View>
      <View style={styles.actions}>
        {children}
      </View>
    </View>
  )
};

export default Review;