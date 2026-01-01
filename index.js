import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@apollo/server/express4";
import cors from "cors";
import "dotenv/config";
import { pool } from './db/db.js';

import axios from 'axios';  // if "type": "module" in package.json


async function startServer() {
    const app = express();

    const server = new ApolloServer({
        typeDefs: `
      type Todo {
        id: ID!
        title: String!
        completed: Boolean!
        level: String!
    }
      type Query {
        getTodos: [Todo]
    }
      input CreateTodoInput {
        title: String!
        level: String!
    }
      input UpdateTodoInput {
        title: String
        completed: Boolean
        level: String
    }
      
       type Mutation {
        createTodo(input: CreateTodoInput!): Todo
        updateTodo(id: ID!, input: UpdateTodoInput!): Todo
        deleteTodo(id: ID!): Boolean
        turnstatus(id: ID!): Boolean 
    }
        
    `,
        resolvers: {
            Query: {
                getTodos: async () => {
                    const res = await pool.query('SELECT * FROM todos').then(res => res.rows)
                    return res;
                },
                // getTodos:  () =>[{
                //     id : 1,
                //     title: "Sample Todo",
                //     completed: false,
                //     level: "medium"
                // }]
            },
            Mutation: {
                createTodo: async (_, { input }) => {
                    const { title, level } = input;

                    const res = await pool.query(
                        `INSERT INTO todos (title, level)
                            VALUES ($1, $2)
                            RETURNING *`,
                        [title, level]
                    );
                    return res.rows[0];
                },
                deleteTodo: async (_, { id }) => {
                    await pool.query(
                        `DELETE FROM todos WHERE id = $1`,
                        [id]
                    );
                    return true; // must return Boolean as per schema
                },
                updateTodo: async (_, { id, input }) => {
                    const { title, level } = input;
                    const res = await pool.query(
                        `UPDATE todos SET title = $1, level = $2 WHERE id = $3 RETURNING *`,
                        [title, level, id]
                    );
                    return res.rows[0];
                },
                turnstatus: async (_, { id })=> {
                    const res = await pool.query(
                        `UPDATE todos SET completed = NOT completed WHERE id = $1 RETURNING *`,
                        [id]
                    );
                    return res.rows[0].completed;
                }

            }
        }
    });

    await server.start();
    app.use(
        "/graphql",
        cors(),
        express.json(),
        expressMiddleware(server, {
            context: async ({ req, res }) => ({ req, res })
        })
    );

    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer();