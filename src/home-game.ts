const container = document.querySelector<HTMLDivElement>('#neptune-game');
const template = document.querySelector<HTMLTemplateElement>('#neptune-game-template');

export function showHomeGame(pathname: string): void {
  if (!container || !template) return;

  if (pathname === '/') {
    if (!container.firstElementChild) container.append(template.content.cloneNode(true));
    container.hidden = false;
  } else {
    container.hidden = true;
    container.replaceChildren();
  }
}

// Load the game independently of the React application and its backend.
showHomeGame(window.location.pathname);
