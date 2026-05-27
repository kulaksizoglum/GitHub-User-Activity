
export const getGitHubActivity = async (username) => {
    const url = `https://api.github.com/users/${username}/events/public`
    const response = await fetch(url)

    if (!response.ok) {
        throw new Error(`GitHub API error: ${response.status}`);
    }
    const data = await response.json();
    console.log(response.status)
    return data
} 