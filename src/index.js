#!/usr/bin/env node
import { getGitHubActivity } from "./api.js";
import { formatEvent } from "./formatter.js";

const username = process.argv[2]
console.log(username)
if (!username) {
    console.log("Usage: github-activity <github-username>");
    process.exit(1);
}

try {
    console.log("index started")
    const events = await getGitHubActivity(username);

    events.slice(0, 10).forEach((event) => {
        console.log(`- ${formatEvent(event)}`);
    });

} catch (error) {
    console.log("error in index.js", error)
}