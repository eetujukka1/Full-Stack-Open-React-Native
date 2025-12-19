import { View, Image, StyleSheet } from "react-native";
import Text from "./Text";
import Statistic from "./Statistic";
import { Link } from "react-router-native";

import theme from "../theme";

const styles = StyleSheet.create({
  container: {
    padding: 14,
    backgroundColor: theme.colors.backgroundMain
  },
  basicInfo: {
    display: 'flex',
    flexDirection: 'row'
  },
  infoColumn: {
    display: 'flex',
    flexDirection: 'column',
    flexShrink: 1,
    flexGrow: 1,
    paddingHorizontal: 10
  },
  infoItem: {
    marginVertical: 1,
    marginHorizontal: 10,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 5,
  },
  language: {
    backgroundColor: theme.colors.primary,
    borderRadius: 5,
    alignSelf: 'flex-start',
    padding: 5,
  },
  statisticsRow: {
    paddingTop: 12,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around'
  }
});

const RepositoryItem = ({ item, children }) => {
  if (!item) {
    return <Text>Loading...</Text>;
  }
  return (
    <View testID="repositoryItem" style={styles.container}>

      <View style={styles.basicInfo}>
        <Image
          style={styles.avatar}
          source={{
            uri: item.ownerAvatarUrl,
          }}
        />
        <View style={styles.infoColumn}>
          <Link to={`/${item.id}`}>
            <Text fontWeight='bold' style={styles.infoItem}>
              {item.fullName}
            </Text>
          </Link>
          <Text color='textSecondary' style={styles.infoItem}>
            {item.description}
          </Text>
          <View style={[styles.language, styles.infoItem]}>
            <Text color='background'>
              {item.language}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.statisticsRow}>
        <Statistic text='Stars' amount={item.stargazersCount}/>
        <Statistic text='Forks' amount={item.forksCount}/>
        <Statistic text='Reviews' amount={item.reviewCount}/>
        <Statistic text='Rating' amount={item.ratingAverage}/>
      </View>
      {children}
    </View>
  )
};

export default RepositoryItem;