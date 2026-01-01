import gql from "graphql-tag";

export const CreateCategoryMutation = gql`
    mutation CREATE_CATEGORY($name: String!) {
        createCategory(name: $name) {
            id
            name
        }
    }
`

export const CreateBookMutation = gql`
    mutation CREATE_BOOK (
        $title: String!
        $author: String!
        $description: String
        $image_url: String
        $link: String
        $featured: Boolean
        $category_id: ID!
    ) {
        createBook (
            title: $title
            author: $author
            description: $description
            image_url: $image_url
            link: $link
            featured: $featured
            category_id: $category_id
        ) {
            id
            title
            author
            image_url
            category {
                id
                name
            }
        }
    }
`;

export const UpdateBookMutation = gql`
    mutation UPDATE_BOOK(
    $id: ID!,
    $title: String
    $author: String
    $image_url: String
    $description: String
    $link: String
    $featured: Boolean
    $category_id: ID
  ) {
    updateBook (
        id: $id
        title: $title
        author: $author
        image_url: $image_url
        description: $description
        link: $link
        featured: $featured
        category_id: $category_id
    ) {
        id
    }
  }
`

export const DeleteBookMutation = gql`
    mutation DELETE_BOOK($id: ID!) {
        deleteBook(id: $id) {
            id
            title
            author
        }
    }
`;