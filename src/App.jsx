import { useRef, useState } from 'react';
import './App.css';

const initialCharacters = [
  { id: 1, personaje: "Naruto", anime: "Naruto" },
  { id: 2, personaje: "Goku", anime: "Dragon Ball" },
  { id: 3, personaje: "Kenshin Himura", anime: "Rurouni Kenshin" },
  { id: 4, personaje: "Monkey D. Luffy", anime: "One Piece" },
  { id: 5, personaje: "Edward Elric", anime: "Fullmetal Alchemist: Brotherhood"},
  { id: 6, personaje: "Seto Kaiba", anime: "Yu-Gi-Oh!" },
  { id: 7, personaje: "Nezuco", anime: "Demon Slayer" }
];
const emptyForm = { personaje: '', anime: '' };

export default function App() {
  const [characters, setCharacters] = useState(initialCharacters);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [query, setQuery] = useState('');
  const dialog = useRef(null);
  const nextId = useRef(initialCharacters.length + 1);
  const search = query.trim().toLocaleLowerCase('es');
  const visible = characters.filter(({ personaje, anime }) =>
    [personaje, anime].some((value) => value.toLocaleLowerCase('es').includes(search)));

  function openEditor(character = null) {
    setSelected(character);
    setForm(character ?? emptyForm);
    dialog.current.showModal();
  }

  function saveCharacter(event) {
    event.preventDefault();
    const values = { personaje: form.personaje.trim(), anime: form.anime.trim() };
    if (!values.personaje || !values.anime) return;
    if (selected) {
      setCharacters((current) => current.map((item) =>
        item.id === selected.id ? { ...values, id: selected.id } : item));
    } else {
      const id = nextId.current++;
      setCharacters((current) => [...current, { ...values, id }]);
      setQuery('');
    }
    dialog.current.close();
  }

  function deleteCharacter(character) {
    if (window.confirm(`¿Eliminar a ${character.personaje}?`)) {
      setCharacters((current) => current.filter((item) => item.id !== character.id));
    }
  }

  return (
    <main className="catalog">
      <header className="catalog-header">
        <div>
          <h1>Personajes de anime</h1>
          <p>{characters.length} en la colección</p>
        </div>
        <button type="button" className="primary" onClick={() => openEditor()}>Añadir personaje</button>
      </header>

      <section className="records" aria-label="Colección">
        <label htmlFor="character-search">Buscar en la colección</label>
        <input id="character-search" type="search" placeholder="Nombre o serie" value={query}
          onChange={(event) => setQuery(event.target.value)} />
        {visible.length === 0 && (
          <p role="status">{search ? 'La búsqueda no tiene resultados.' : 'La colección está vacía.'}</p>
        )}
        {visible.length > 0 && (
          <ul className="cards">
            {visible.map((character) => (
              <li key={character.id} className="record">
                <h2>{character.personaje}</h2>
                <p>{character.anime}</p>
                <div className="actions">
                  <button type="button" aria-label={`Editar a ${character.personaje}`}
                    onClick={() => openEditor(character)}>Editar</button>
                  <button type="button" className="danger" aria-label={`Eliminar a ${character.personaje}`}
                    onClick={() => deleteCharacter(character)}>Eliminar</button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <dialog ref={dialog} aria-labelledby="editor-title">
        <form onSubmit={saveCharacter}>
          <h2 id="editor-title">{selected ? 'Editar personaje' : 'Nuevo personaje'}</h2>
          <label htmlFor="character-name">Personaje</label>
          <input id="character-name" value={form.personaje} maxLength={100} autoFocus required
            onChange={(event) => setForm({ ...form, personaje: event.target.value })} />
          <label htmlFor="anime-name">Anime</label>
          <input id="anime-name" value={form.anime} maxLength={100} required
            onChange={(event) => setForm({ ...form, anime: event.target.value })} />
          <div className="actions">
            <button type="button" onClick={() => dialog.current.close()}>Cancelar</button>
            <button type="submit" className="primary">Guardar</button>
          </div>
        </form>
      </dialog>
    </main>
  );
}
