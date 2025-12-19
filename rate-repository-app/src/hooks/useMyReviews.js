import { useQuery } from '@apollo/client/react';
import { GET_MY_REVIEWS } from '../graphql/queries';

const useMyReviews = () => {
  const { data, loading, error, refetch } = useQuery(GET_MY_REVIEWS, {
    fetchPolicy: 'cache-and-network',
  });

  return { 
    reviews: data?.me?.reviews,
    loading,
    error,
    refetch,
  };
};

export default useMyReviews;