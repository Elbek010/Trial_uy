export function bindImageUpload(input, preview, maxSizeMb = 4) {
  input.addEventListener('change', () => {
    preview.replaceChildren();
    [...input.files].forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      if (file.size > maxSizeMb * 1024 * 1024) return;
      const image = document.createElement('img');
      image.src = URL.createObjectURL(file);
      image.onload = () => URL.revokeObjectURL(image.src);
      preview.appendChild(image);
    });
  });
}
