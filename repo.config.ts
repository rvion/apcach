import { defineRepo } from 'rvlib-shipkit/src/repo-config.ts'

export default defineRepo({
    name: 'rvlib-apcach',
    speaksAs: 'rvion',
    visibility: 'public',
    venues: [],
    // the hooks hold this Mac's paths and the repo is public: they stay untracked, installed by `sk hooks install`
    off: { SK034: 'the commit hooks are local to this Mac: the repo is public, and they name its paths' },
    hooks: {
        // the repo's folder name is the library's own public name and its main function, apcach(): no leak
        leakAllow: [
            { reason: 'apcach is the public name of the library this repo ports, and its API', patterns: ['fp:d124c4aedbec'] },
            { reason: "shipkit's managed gitignore block names a tool folder; .gitignore never ships to npm", paths: ['.gitignore'], patterns: ['fp:d1cae170aa3a'] },
        ],
    },
    // the port lives on this branch; the npm token is read at publish time into a throwaway userconfig
    release: {
        branch: 'rvion/typescript-conversion',
        npm: true,
        npmTokenCommand: ['sk', 'secret', 'get', 'rv/npm/token'],
    },
})
