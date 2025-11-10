import { RootRoute } from "./routes/__root";
import { homeRoute } from "./routes/home-route";


export const routeTree = RootRoute.addChildren([homeRoute]);
