import { FlatList, StyleSheet, TextInput } from 'react-native';
import useRepositories from '../hooks/useRepositories';
import RepositoryItem from './RepositoryItem';
import ItemSeparator from './ItemSeparator';
import { Picker } from '@react-native-picker/picker';
import { useState, useEffect } from 'react';
import { useDebounce } from 'use-debounce';

import theme from '../theme';

const SORT_OPTIONS = {
  'Latest repositories': {
    orderBy: 'CREATED_AT',
    orderDirection: 'DESC',
  },
  'Highest rated': {
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'DESC',
  },
  'Lowest rated': {
    orderBy: 'RATING_AVERAGE',
    orderDirection: 'ASC',
  },
};

const styles = StyleSheet.create({
  picker: {
    margin: 10,
    backgroundColor: theme.colors.backgroundMain,
    borderRadius: 5,
  },
  searchInput: {
    margin: 10,
    backgroundColor: theme.colors.backgroundMain,
    borderRadius: 5,
    padding: 10,
    color: theme.colors.textPrimary,
  },
});

const RepositoryList = () => {
  const [sortBy, setSortBy] = useState('Latest repositories');
  const sortVariables = SORT_OPTIONS[sortBy] || SORT_OPTIONS['Latest repositories'];
  const [keywordInput, setKeywordInput] = useState('');
  const [keyword] = useDebounce(keywordInput, 500);

  const onEndReach = () => {
    handleFetchMore();
  };
  
  const { repositories, handleFetchMore, loading, refetch } = useRepositories({
    ...sortVariables,
    searchKeyword: keyword,
  });

  useEffect(() => {
    refetch({
      ...sortVariables,
      searchKeyword: keyword,
    });
  }, [sortBy, keyword]);

  return (
    <>
      <Picker
        selectedValue={sortBy}
        onValueChange={(value) => setSortBy(value)}
        style={styles.picker}
      >
        {Object.keys(SORT_OPTIONS).map((option) => (
          <Picker.Item key={option} label={option} value={option} />
        ))}
      </Picker>
      <TextInput
        placeholder="Search repositories..."
        value={keywordInput}
        onChangeText={setKeywordInput}
        style={styles.searchInput}
      />
      <FlatList
        data={repositories?.edges?.map(edge => edge.node) || []}
        ItemSeparatorComponent={ItemSeparator}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <RepositoryItem item={item}/>}
        onEndReached={onEndReach}
        onEndReachedThreshold={0.2}
      />
    </>
  );
};

export default RepositoryList;