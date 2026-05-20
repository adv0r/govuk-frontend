import { updateChangelog } from '../shared/github-scripts/changelog-release-helper.mjs'

const { npm_old_version: previousVersion, npm_new_version: newVersion } =
  process.env

if (!previousVersion || !newVersion) {
  throw new Error('Both previous and new version must be set to continue.')
}

console.log(
  `Updating changelog from version ${previousVersion} to ${newVersion}...`
)

updateChangelog(newVersion, previousVersion)
