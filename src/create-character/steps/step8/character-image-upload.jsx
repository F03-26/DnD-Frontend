import { useEffect, useRef, useState } from 'react';

const MAX_SIZE = 5 * 1024 * 1024;
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp'];

export default function CharacterImageInput({ file, onChange, currentUrl = null }) {
  const [preview, setPreview] = useState(null);
  const [error, setError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (!file) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  const handleChange = (e) => {
    const selected = e.target.files?.[0];
    e.target.value = '';
    if (!selected) return;

    if (!ALLOWED.includes(selected.type)) {
      setError('Formato no permitido. Usa JPG, PNG o WebP.');
      return;
    }
    if (selected.size > MAX_SIZE) {
      setError('La imagen no puede superar los 2 MB.');
      return;
    }
    setError('');
    onChange(selected);
  };

  const handleRemove = () => {
    setError('');
    onChange(null);
  };

  const shown = preview || currentUrl;

  return (
    <div className="char-image-input">
      <div className="char-image-input__frame">
        {shown ? (
          <img src={shown} alt="Imagen del personaje" />
        ) : (
          <span className="char-image-input__placeholder">Sin imagen</span>
        )}
      </div>

      <div className="char-image-input__actions">
        <button
          type="button"
          className="btn"
          onClick={() => inputRef.current?.click()}
        >
          {shown ? 'Cambiar imagen' : 'Subir imagen'}
        </button>

        {file && (
          <button type="button" className="btn btn-secondary" onClick={handleRemove}>
            Quitar
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={handleChange}
        hidden
      />

      <small className="char-image-input__hint">JPG, PNG o WebP. Máximo 5 MB.</small>
      {error && <p className="char-image-input__error" role="alert">{error}</p>}
    </div>
  );
}