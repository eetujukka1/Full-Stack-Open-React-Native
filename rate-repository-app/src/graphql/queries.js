import { gql } from '@apollo/client';
import { REPOSITORY_FRAGMENT, REVIEW_FRAGMENT } from './fragments';

export const GET_REPOSITORIES = gql`
  query Repositories($after: String, $first: Int, $orderBy: AllRepositoriesOrderBy, $orderDirection: OrderDirection, $searchKeyword: String) {
    repositories(after: $after, first: $first, orderBy: $orderBy, orderDirection: $orderDirection, searchKeyword: $searchKeyword) {
      edges {
        cursor
        node {
          ...RepositoryFragment
        }
      }
      pageInfo {
        endCursor
        hasNextPage
        hasPreviousPage
        startCursor
      }
    }
  }
  ${REPOSITORY_FRAGMENT}
`;

export const GET_REPOSITORY = gql`
  query Repository($repositoryId: ID!, $after: String, $first: Int) {
    repository(id: $repositoryId) {
      ...RepositoryFragment,
      url,
      reviews(after: $after, first: $first) { 
        edges {
          cursor
          node {
            ...ReviewFragment,
              user {
                id
                username
            }
          }
        }
        pageInfo {
          endCursor
          hasNextPage
          hasPreviousPage
          startCursor
        }
      }
    }
  }
  ${REPOSITORY_FRAGMENT}
  ${REVIEW_FRAGMENT}
`;

export const GET_MY_REVIEWS = gql`
  query Me {
    me {
      reviews {
        edges {
          node {
            ...ReviewFragment,
            repository {
              id
              fullName
            }
          }
        }
      }
    }
  }
  ${REVIEW_FRAGMENT}
`;

export const CHECK_AUTH = gql`
  query Me {
    me {
      id
    }
  }
`;