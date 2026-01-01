{/* <index.js>
import { ApolloServer } from "@apollo/server";
import { startServerAndCreateNextHandler } from "@as-integrations/next";
import axios from "axios";

const server = new ApolloServer({
  typeDefs: `
    type Todo {
      id: ID!
      title: String!
      completed: Boolean!
    }

    type User {
      id: ID!
      name: String!
      username: String!
      email: String!
      phone: String!
      website: String!
    }

    type User {
      id: ID!
      name: String!
      username: String!
      email: String!
      phone: String!
      website: String!
    }

    type Query {
      getOnlineTodos: [Todo]
      getUsers: [User]
      getUsersSpecific: [User]
    }
  `,
  resolvers: {
    Query: {
      getOnlineTodos: async () =>
        (await axios.get("https://jsonplaceholder.typicode.com/todos")).data,

      getUsers: async () =>
        (await axios.get("https://jsonplaceholder.typicode.com/users")).data,
      getUsersSpecific : async () => 
        (await axios.get('https://jsonplaceholder.typicode.com/users')).data,
    },
  },
});
const handler = startServerAndCreateNextHandler(server);
export { handler as GET, handler as POST };
<index.js/> */}