import { gql } from "@apollo/client"

export const REPOSITORY_FRAGMENT = `
  fragment RepositoryFragment on Repository {
    id
    fullName
    language
    forksCount
    description
    stargazersCount
    reviewCount
    ratingAverage
    ownerAvatarUrl
  }
`

export const REVIEW_FRAGMENT = `
fragment ReviewFragment on Review {
  id
  text
  rating
  createdAt
}
`