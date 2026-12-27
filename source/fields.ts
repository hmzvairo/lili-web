// Input limits mirroring the app's own validation, for the static
// copy (the Space build derives these from the server schemas).
export function actionFields() {
  return {
    plant: { title: { maxLength: 60 } },
    addTag: { tag: { maxLength: 30, required: true } },
    ownerPanel: { password: { maxLength: 64, required: true } },
  };
}
