// Persist Eleventy output (incl. eleventy-img's optimized images) between
// Netlify builds so unchanged images aren't re-encoded every deploy.
const PATHS = ["_site", ".cache"];

export const onPreBuild = async ({ utils }) => {
	for (const p of PATHS) {
		if (await utils.cache.restore(p)) console.log(`Restored ${p} from cache`);
	}
};

export const onPostBuild = async ({ utils }) => {
	for (const p of PATHS) {
		if (await utils.cache.save(p)) console.log(`Saved ${p} to cache`);
	}
};
