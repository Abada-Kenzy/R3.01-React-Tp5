import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import Ardoise from './Ardoise.jsx'

describe('Ardoise', () => {
  it('affiche le stand par défaut quand la prop stand est absente', () => {
    render(<Ardoise nom="Le Gourmand" poids={300} />)
    screen.debug()
    expect(screen.getByText("Camion en vadrouille", { exact: false })).toBeInTheDocument()
  })

  it('affiche le stand fourni quand la prop stand est présente', () => {
    render(<Ardoise nom="Le Gourmand" poids={300} stand="À la maison" />)
    expect(screen.getByText(/À la maison/)).toBeInTheDocument()
  })
})
