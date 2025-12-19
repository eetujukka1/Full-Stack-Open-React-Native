import { View, StyleSheet, ScrollView } from 'react-native';
import Constants from 'expo-constants';
import AppBarTab from './AppBarTab';

import { useQuery } from '@apollo/client/react';
import { CHECK_AUTH } from '../graphql/queries';

import theme from '../theme';

const styles = StyleSheet.create({
  container: {
    paddingTop: Constants.statusBarHeight + 10,
    paddingBottom: 20,
    backgroundColor: theme.colors.backgroundSecondary,
    minHeight: 80,
    alignItems: 'center',
  },
  scrollView: {
    flexGrow: 0,
    width: '100%',
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  }
});

const AppBar = () => {
  const me = useQuery(CHECK_AUTH);

  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        contentContainerStyle={styles.contentContainer}
        style={styles.scrollView}
        showsHorizontalScrollIndicator={false}
      >
        <AppBarTab text='Repositories' to='/'/>
        {me.loading ? (
          <AppBarTab text='Loading...' to='#'/>
        ) : me.error ? (
          <>
            <AppBarTab text='Sign in' to='/signin'/>
            <AppBarTab text='Sign up' to='/signup' />
          </>
        ) : me.data?.me ? (
          <>
            <AppBarTab text='Create a review' to='/create'/>
            <AppBarTab text='My reviews' to='/myreviews'/>
            <AppBarTab text='Sign out' to='/signout'/>
          </>
        ) : (
          <>
            <AppBarTab text='Sign in' to='/signin'/>
            <AppBarTab text='Sign up' to='/signup' />
          </>        )}
      </ScrollView>
    </View>
  );
};

export default AppBar;