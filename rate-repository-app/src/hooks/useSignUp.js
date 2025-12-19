import { useMutation } from "@apollo/client/react";
import { SIGN_UP } from "../graphql/mutations";
import useAuthStorage from '../hooks/useAuthStorage';
import { useApolloClient } from "@apollo/client/react";

const useSignUp = () => {
  const authStorage = useAuthStorage();
  const apolloClient = useApolloClient();

  const [mutate, result] = useMutation(SIGN_UP);

  const signUp = async ({ username, password }) => {
    const user = {
      username,
      password
    }
    const { data } = await mutate({ variables: { user } });
    if (data?.id) {
      await authStorage.setAccessToken(data.authenticate.accessToken);
      apolloClient.resetStore();
    }
    return { data };
  };

  return [signUp, result];
};

export default useSignUp;