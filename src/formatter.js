export function formatEvent(event) {
    const repo = event.repo.name;

    switch (event.type) {
        case "PushEvent":
            if (event.payload?.commits?.length) {
                return `Pushed ${event.payload.commits.length} commit(s) to ${repo}`;
            } else {
                return `Pushed to ${repo}`;
            }

        case "IssuesEvent":
            return `${capitalize(event.payload.action)} an issue in ${repo}`;

        case "WatchEvent":
            return `Starred ${repo}`;

        case "ForkEvent":
            return `Forked ${repo}`;

        case "CreateEvent":
            return `Created ${event.payload.ref_type} in ${repo}`;

        default:
            return `${event.type} in ${repo}`;
    }
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}