import { Liquid } from "liquidjs";
import findFreePorts from "find-free-ports";
import fs from "fs";
import path from "path";
import util from "util";

import appsJson from "./apps.json" with { type: "json" };

const __dirname = path.resolve();
const nginxPath = path.resolve(__dirname, "src/lib/server/nginx");
const nginxConfPath = path.resolve(nginxPath, "conf.d");

const engine = new Liquid({
	root: nginxPath,
	extname: ".liquid"
});

const exec = util.promisify((await import("node:child_process")).exec);

exec(
	'echo resolver $(awk \'BEGIN{ORS=" "} $1=="nameserver" {print $2}\' /etc/resolv.conf) "ipv6=off;" > /etc/nginx/resolvers.conf'
).catch((err) => {
	console.log("Error setting resolvers", err);
});

/**
 * @type {{ url: string; name: string; icon: string; }[]}
 */
export const apps = [];

export async function generateConfigs() {
	if (!fs.existsSync(nginxConfPath)) {
		fs.mkdirSync(nginxConfPath, { recursive: true });
	}

	const ports = await findFreePorts(appsJson.length, { startPort: 8000 });

	const promises = [];

	for (const [i, app] of appsJson.entries()) {
		const id = app.name.toLowerCase().replaceAll(" ", "-");
		const port = ports[i];

		promises.push(
			engine
				.renderFile("proxy", {
					id,
					url: app.url,
					port
				})
				.then((data) => {
					fs.writeFileSync(`${nginxConfPath}/${id}.conf`, data);

					console.log(`${app.name}: listening on port ${port}`);

					const url = new URL(app.url);

					apps.push({
						...app,
						url: `:${url.port}/${url.pathname}`
					});
				})
		);
	}

	await Promise.all(promises);

	exec("nginx -s reload").catch((err) => {
		console.log(err);
	});
}
