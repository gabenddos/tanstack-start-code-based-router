import type { getRouter } from "./router";
import { RootRoute } from "./routes/__root";
import { homeRoute } from "./routes/home-route";

export const routeTree = RootRoute.addChildren([homeRoute]);

declare module "@tanstack/react-start" {
	interface Register {
		ssr: true;
		router: Awaited<ReturnType<typeof getRouter>>;
	}
}
