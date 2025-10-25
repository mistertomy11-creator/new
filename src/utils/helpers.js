export function setButtonText(
  btn,
  isLoading,
  defaultText = "Save",
  loadingText = "Saving..."
) {
  if (isLoading) {
    // set the loading text (done)
    btn.textContent = loadingText;
    console.log(`Setting text to ${loadingText}`);
  } else {
    // not set loading text(done)
    btn.textContent = defaultText;
  }
}
