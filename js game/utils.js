export const random = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;

export const addLogToDOM = (logsContainer, text) => {
  if (!logsContainer) return;

  const $p = document.createElement('p');
  $p.innerText = text;
  logsContainer.insertBefore($p, logsContainer.children[0]);
};

export const disableButtons = () => {
  document.querySelectorAll('.control .button').forEach((btn) => {
    btn.disabled = true;
  });
};

export const createClickCounter = (maxClicks = 5) => {
  let clicks = 0;

  return {
    getRemaining: () => Math.max(maxClicks - clicks, 0),
    useClick: (buttonLabel) => {
      if (clicks >= maxClicks) {
        return { allowed: false, remaining: 0 };
      }

      clicks += 1;
      const remaining = maxClicks - clicks;
      console.log(`[${buttonLabel}] Натискань: ${clicks}/${maxClicks}. Залишилось кліків: ${remaining}`);
      return { allowed: true, remaining };
    },
  };
};