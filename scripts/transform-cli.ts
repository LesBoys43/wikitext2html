import {existsSync} from 'fs';
import {pathToFileURL} from 'url';

// eslint-disable-next-line
const __dirname = import.meta.dirname;

const USAGE = 'Usage: nr transform "<Wikitext>"';

function check(cond: boolean, msg: string): asserts cond {
	if (!cond) {
		console.error('ERROR:', msg);
		console.info(USAGE);
		process.exit(1);
	}
}

check(process.argv.length === 3, 'Too few arguments.');

check(existsSync(`${__dirname}/../dist/index.js`), "Dist doesn't exists. Please run \"nr build\" first.");

const {wikitextToHtml} = await import(pathToFileURL(`${__dirname}/../dist/index.js`).href);

try {
	console.log('Result: \n', wikitextToHtml(process.argv[2]));
} catch (e) {
	console.error('Transform failed:', e);
}
