import RepositoryItem from "./RepositoryItem";
import { View, Text, StyleSheet, Pressable, Linking } from "react-native";
import useRepository from "../hooks/useRepository";
import { useParams } from "react-router-native";
import Button from "./Button";
import theme from "../theme";
import ItemSeparator from "./ItemSeparator";
import Review from "./Review";
import { FlatList } from "react-native";

const styles = StyleSheet.create({
  container: {
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: theme.colors.backgroundMain,
    paddingHorizontal: 10,
    paddingVertical: 10,
  }
});

const Repository = () => {
  const { id } = useParams();
  
  const { repository, loading, error, handleFetchMore } = useRepository(id);
    
  const onEndReach = () => {
    handleFetchMore();
  };

  return (
    <>
      <View style={styles.container}>
        <RepositoryItem item={repository}>
          <Button onPress={() => Linking.openURL(repository.url)}>Open in GitHub</Button>
        </RepositoryItem>
      </View>
      <ItemSeparator />
      <FlatList
        data={repository?.reviews?.edges?.map(edge => edge.node) || []}
        ItemSeparatorComponent={ItemSeparator}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <Review review={item} />}
        onEndReached={onEndReach}
        onEndReachedThreshold={0.2}
      />
    </>
  );
};

export default Repository;