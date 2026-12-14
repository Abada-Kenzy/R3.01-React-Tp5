import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Ardoise from './Ardoise.jsx'

describe('Ardoise', () => {
  it('affiche le stand par défaut quand la prop stand est absente', () => {
    render(<Ardoise nom="Le Gourmand" poids={300} />)
    expect(screen.getByText(/Camion en vadrouille/)).toBeInTheDocument()
  })
})

