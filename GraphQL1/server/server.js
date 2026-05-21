import {ApolloServer} from '@apollo/server'
import {startStandaloneServer} from '@apollo/server/standalone'

let users= [{id: "01", name: "Fatimo", age: 30, isMarried: false}];

const typeDefs= `
    type Query{
    getUsers: [User]
    getUserById(id:ID): User
    }

    type Mutation{
    createUser(name: String!, age: Int!, isMarried: Boolean!): User
    }

    type User{
    id: ID
    name: String
    age: Int
    isMarried: Boolean
    }
       `
const resolvers={
    Query: {
        getUsers: ()=>{
            return users;
        },
getUserById: (parent, args)=>{
    const id= args.id;
    return users.find((user)=>{user.id === id});
       }
    }, 
    Mutation: {
        createUser: (parent, args)=>{
            const { name, age, isMarried} = args;
            const newUser = {
                id: (users.length + 1).toString(), name, age, isMarried,
            };
            users.push(newUser);
        },
    }
}

const server= new ApolloServer({ typeDefs, resolvers});
const {url} = await startStandaloneServer(server, {
    listen: {port:3500},
});

console.log(`server running on port ${url}`);