import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import App from './App';

test('adds, finds, edits and deletes a character', () => {
  vi.spyOn(window, 'confirm').mockReturnValue(true);
  render(<App />);
  fireEvent.click(screen.getByRole('button', { name: 'Añadir personaje' }));
  fireEvent.change(screen.getByLabelText('Personaje'), { target: { value: 'Rei' } });
  fireEvent.change(screen.getByLabelText('Anime'), { target: { value: 'Evangelion' } });
  fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));

  fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'evangelion' } });
  expect(screen.getByRole('heading', { name: 'Rei' })).toBeInTheDocument();
  expect(screen.queryByRole('heading', { name: 'Goku' })).not.toBeInTheDocument();

  fireEvent.click(screen.getByRole('button', { name: 'Editar a Rei' }));
  fireEvent.change(screen.getByLabelText('Personaje'), { target: { value: 'Rei Ayanami' } });
  fireEvent.click(screen.getByRole('button', { name: 'Guardar' }));
  fireEvent.click(screen.getByRole('button', { name: 'Eliminar a Rei Ayanami' }));
  expect(screen.queryByRole('heading', { name: 'Rei Ayanami' })).not.toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('La búsqueda no tiene resultados.');
});
