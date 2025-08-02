import type { Handle } from "@sveltejs/kit";
import { apps, generateConfigs } from "$lib/server/nginx";

generateConfigs();

export const handle: Handle = async ({ event, resolve }) => {
	event.locals.apps = apps;

	return resolve(event);
};
