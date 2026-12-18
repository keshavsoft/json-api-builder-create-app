import {Hono} from "hono";
import {serveStatic} from '@hono/node-server/serve-static';
import receiptsRoutes from "./receipts/routes.js";
const input = {
  dataRoot: "./data"
};
const app = new Hono();
app.use('/*', serveStatic({
  root: './public'
}));
app.route("/receipts", receiptsRoutes(input));
export default app;
