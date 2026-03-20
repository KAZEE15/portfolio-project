// Shared module-level state for intro animation
// Persists during client-side navigation, resets on full page reload
export let introHasPlayed = false;

export function setIntroPlayed() {
  introHasPlayed = true;
}
