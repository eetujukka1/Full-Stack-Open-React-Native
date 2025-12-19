import { FlatList, Alert } from "react-native";
import { useNavigate } from 'react-router-native';
import useMyReviews from "../hooks/useMyReviews";
import Review from "./Review";
import ItemSeparator from "./ItemSeparator";
import Button from "./Button";
import useDeleteReview from "../hooks/useDeleteReview";

const MyReviews = () => {
  const { reviews, loading, error, refetch } = useMyReviews();
  const navigate = useNavigate();

  const openRepository = (repositoryId) => {
    navigate(`/${repositoryId}`);
  };

  const [deleteReview] = useDeleteReview();

  const handleDeleteReview = async (deleteReviewId) => {
    Alert.alert(
      'Delete review',
      'Are you sure you want to delete this review?',
      [
        {
          text: 'Cancel',
          onPress: () => {},
          style: 'cancel',
        },
        {
          text: 'Delete',
          onPress: async () => {
            await deleteReview(deleteReviewId);
            refetch();
          },
        },
      ]
    );
  };
  return (
      <FlatList
        data={reviews?.edges?.map(edge => edge.node) || []}
        ItemSeparatorComponent={ItemSeparator}
        keyExtractor={item => item.id}
        renderItem={({item}) => <>
          <Review review={item}>
            <Button
              onPress={() => openRepository(item.repository?.id)}
            >View repository</Button>
            <Button
              onPress={() => handleDeleteReview(item.id)}
              color='error'
            >Delete review</Button>
          </Review>
        </>}
      />
  );
};

export default MyReviews;