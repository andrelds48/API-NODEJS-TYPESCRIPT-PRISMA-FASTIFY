import Fastify from "fastify";
import { userRoutes } from "./routes/user.routes.js";
import { contactsRoutes } from "./routes/contact.routes.js";

const app = Fastify({
  // logger: true,
});

app.register(userRoutes, {
  prefix: "/users",
});

app.register(contactsRoutes, {
  prefix: "/contacts",
});

try {
  await app.listen({ port: 3100 });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}

// export default app;

console.log("Server is running on port 3100");
//
//
// import Fastify from "fastify";

// const fastify = Fastify({
//   // logger: true,
// });

// fastify.get("/", async () => {
//   return { hello: "world" };
// });

// try {
//   await fastify.listen({ port: 3100 });
// } catch (err) {
//   fastify.log.error(err);
//   process.exit(1);
// }

// export default fastify;

// console.log("Server is running on port 3100");

// const start = async () => {
//   try {
//     await fastify.listen({ port: 3000 })
//   } catch (err) {
//     fastify.log.error(err)
//     process.exit(1)
//   }
// }
// start()
