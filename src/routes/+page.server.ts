import { error } from "@sveltejs/kit";
import type { PageServerLoad } from "./$types";
import apps from "$lib/server/apps.json";

export const load: PageServerLoad = ({ params }) => {
	return {
		apps
	};
};
