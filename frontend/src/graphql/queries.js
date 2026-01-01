import gql from "graphql-tag";

export const CategoriesQuery = gql`
    query {
        categories {
            id
            name
        }
    }
`;

export const BooksQuery = gql`
    query {
        books {
            id
            title
            author
            image_url
            featured
            category {
                id
            }
        }
    }
`;

// export const CategoryBooksQuery = gql`
//     query ($id: ID!) {
//         category (id: $id) {
//             books {
//                 id
//                 title
//                 author
//                 image_url
//             }
//         }
//     }
// `;

// export const FeaturedBooksQuery = gql`
//     query {
//         featuredBooks(featured: true) {
//             id
//             title
//             author
//             image_url
//         }
//     }
// `;

export const BookQuery = gql`
    query ($bookId: ID!) {
        book(id: $bookId) {
            title
            author
            image_url
            link
            description
            category {
                id
                name
            }
        }
    }
`

export const searchQuery = gql`
    query ($search: String!) {
        search (search: $search) {
            id
            title
            author
            image_url
            featured
        }
    }
`