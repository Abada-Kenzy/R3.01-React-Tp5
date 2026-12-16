import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import FiltrePiquant from './FiltrePiquant.jsx'
import { burgers } from '../data/burgers.js'

describe('FiltrePiquant', () => {
  it('fournir 2 burgers avec un seuil de 3', () => {
    render(<FiltrePiquant burgers={burgers} seuil={3} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Le Gourmand');
    expect(items[1]).toHaveTextContent('Le Signature');
  })

  it('fournir 1 burger avec un seuil de 5', () => {
    render(<FiltrePiquant burgers={burgers} seuil={5} />);
    const items = screen.getAllByRole('listitem');
    expect(items).toHaveLength(1);
    expect(screen.getByRole('listitem')).toHaveTextContent('Le Signature');
  })

  it('fournir 4 burgers avec un seuil de 0', () => {
    render(<FiltrePiquant burgers={burgers} seuil={0} />);
    expect(screen.getAllByRole('listitem')).toHaveLength(4);
  })

  it('fournir un message quand aucun burger ne correspond', () => {
    render(<FiltrePiquant burgers={[]} seuil={3} />);
    expect(screen.getByText('Aucun burger ne correspond')).toBeInTheDocument();
    expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  })
})
