import { useMutation } from "@apollo/client/react";
import { REVIEW } from "../graphql/mutations";

const useCreateReview = () => {

  const [mutate, result] = useMutation(REVIEW);

  const signIn = async ({ 
    ownerName,
    rating,
    repositoryName,
    text
   }) => {
    const review = {
      ownerName,
      rating: Number(rating),
      repositoryName,
      text
    };
    const { data } = await mutate({ variables: { review } });
    return { data };
  };

  return [signIn, result];
};

export default useCreateReview;