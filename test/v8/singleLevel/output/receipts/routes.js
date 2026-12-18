import {Hono} from "hono";
import createRoutes from "./create/end-points.js";
import showAllRoutes from "./showAll/end-points.js";
const app = new Hono();
app.route("/create", createRoutes(input));
app.route("/show-all", showAllRoutes(input));
export default app;
