/* The address of one of our own files with its version (scripts/asset-versions.js), so browsers can keep it for a year. */
import VERSIONS from './asset-versions.json';

export const asset = file => (VERSIONS[file] ? `${file}?v=${VERSIONS[file]}` : file);
