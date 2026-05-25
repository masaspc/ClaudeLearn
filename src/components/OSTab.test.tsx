import { render, screen, fireEvent } from '@testing-library/react'
import { OSTab } from './OSTab'

describe('OSTab', () => {
  it('デフォルトで Windows の内容を表示する', () => {
    render(<OSTab windows="windows-content" mac="mac-content" />)
    expect(screen.getByText('windows-content')).toBeInTheDocument()
    expect(screen.queryByText('mac-content')).not.toBeInTheDocument()
  })

  it('macOS タブをクリックすると mac の内容を表示する', () => {
    render(<OSTab windows="windows-content" mac="mac-content" />)
    fireEvent.click(screen.getByText('macOS'))
    expect(screen.getByText('mac-content')).toBeInTheDocument()
    expect(screen.queryByText('windows-content')).not.toBeInTheDocument()
  })

  it('Windows タブに戻ると windows の内容を表示する', () => {
    render(<OSTab windows="windows-content" mac="mac-content" />)
    fireEvent.click(screen.getByText('macOS'))
    fireEvent.click(screen.getByText('Windows'))
    expect(screen.getByText('windows-content')).toBeInTheDocument()
  })
})
