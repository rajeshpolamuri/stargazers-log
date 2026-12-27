const list = document.querySelector("#starred");

async function loadStarredRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    list.replaceChildren();

    for (const repository of repositories) {
      const item = document.createElement("li");
      const name = document.createElement("a");
      const date = document.createElement("time");
      const [owner, repo] = repository.name.split("/");

      name.className = "repo-name";
      name.href = `https://github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
      name.textContent = repository.name;

      date.className = "starred-date";
      date.dateTime = repository.starred;
      date.textContent = `Starred ${repository.starred}`;

      item.append(name, date);
      list.append(item);
    }

    if (repositories.length === 0) {
      const emptyState = document.createElement("li");
      emptyState.className = "status";
      emptyState.textContent = "No starred repositories yet.";
      list.append(emptyState);
    }
  } catch (error) {
    const message = document.createElement("li");
    message.className = "status";
    message.textContent = "Could not load repositories. Please try again later.";
    list.replaceChildren(message);
    console.error("Unable to load starred repositories:", error);
  } finally {
    list.setAttribute("aria-busy", "false");
  }
}

loadStarredRepositories();