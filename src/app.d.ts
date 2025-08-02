// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}

		interface Locals {
			apps: ProxyApp[];
		}

		// interface PageData {}
		// interface PageState {}
		// interface Platform {}
	}
}

export interface ProxyApp {
	url: string;
	name: string;
	icon: string;
}

export {};
