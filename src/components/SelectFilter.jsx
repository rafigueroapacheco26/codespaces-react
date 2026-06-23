import { useMemo, useState } from 'react'

export default function SelectFilter({ options = [], label = 'Selecciona una opción', placeholder = 'Escribe para filtrar...' }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState('')
  const [isOpen, setIsOpen] = useState(false)

  const normalizedQuery = query.trim().toLowerCase()
  const filteredOptions = useMemo(
    () =>
      options.filter((option) =>
        option.toLowerCase().includes(normalizedQuery)
      ),
    [options, normalizedQuery]
  )

  const handleInputChange = (event) => {
    setQuery(event.target.value)
    setIsOpen(true)
  }

  const handleSelectOption = (option) => {
    setSelected(option)
    setQuery(option)
    setIsOpen(false)
  }

  const handleInputKeyDown = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault()
      const exactMatch = options.find(
        (option) => option.toLowerCase() === normalizedQuery
      )
      if (exactMatch) {
        handleSelectOption(exactMatch)
      }
    }
  }

  return (
    <div className="select-filter">
      <label className="select-filter__label">{label}</label>
      <input
        className="select-filter__input"
        type="text"
        value={query}
        placeholder={placeholder}
        onChange={handleInputChange}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleInputKeyDown}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      />

      {isOpen && (
        <div className="select-filter__dropdown" role="listbox">
          {filteredOptions.length > 0 ? (
            filteredOptions.map((option) => (
              <button
                key={option}
                type="button"
                className="select-filter__option"
                onClick={() => handleSelectOption(option)}
              >
                {option}
              </button>
            ))
          ) : (
            <div className="select-filter__empty">No se encontraron opciones</div>
          )}
        </div>
      )}

      {selected && (
        <div className="select-filter__selected">
          Seleccionado: <strong>{selected}</strong>
        </div>
      )}
    </div>
  )
}
