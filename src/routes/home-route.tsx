import { createRoute } from "@tanstack/react-router";
import { RootRoute } from "./__root";

    export const homeRoute = createRoute({
	getParentRoute: () => RootRoute,
	path: "/",
	component: () => <div>Home</div>,
});
