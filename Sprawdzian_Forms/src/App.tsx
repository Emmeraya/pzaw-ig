import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import { useState } from 'react'

interface Guest {
  id: number
  name: string
  email: string
  phone: string
  ticketType: string
}

interface GuestFormData {
  name: string
  email: string
  phone: string
  ticketType: string
}

type FormErrors = Partial<Record<keyof GuestFormData, string>>
const MAX_GUESTS = 10
const emptyForm: GuestFormData = {
  name: '',
  email: '',
  phone: '',
  ticketType: '',
}

const initialGuests: Guest[] = [
  {
    id: 1,
    name: 'Anna Kowalska',
    email: 'anna@example.com',
    phone: '+48501123456',
    ticketType: 'standard',
  },
  {
    id: 2,
    name: 'Jan Nowak',
    email: 'jan@example.com',
    phone: '+48602123456',
    ticketType: 'vip',
  },
  {
    id: 3,
    name: 'Maria Wiśniewska',
    email: 'maria@example.com',
    phone: '+48603123456',
    ticketType: 'student',
  },
]

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
function validatePhone(phone: string): boolean {
  const noSpaces = phone.replace(/\s/g, '')
  return /^\d{9}$/.test(noSpaces) || /^\+\d{11}$/.test(noSpaces)
}
function normalizePhone(phone: string): string {
  const noSpaces = phone.replace(/\s/g, '')
  return noSpaces.startsWith('+') ? noSpaces : '+48' + noSpaces
}
function validateName(name: string): string {
  const trimmed = name.trim()
  if (trimmed.length === 0) return 'Imię i nazwisko nie może być puste.'
  if (trimmed.length < 3) return 'Imię i nazwisko musi mieć minimum 3 znaki.'

  const words = trimmed.split(/\s+/)
  if (words.length < 2) return 'Podaj imię i nazwisko.'
  const allCapitalized = words.every(word => /^\p{Lu}/u.test(word))
  if (!allCapitalized) return 'Imię i nazwisko powinny zaczynać się wielką literą.'

  return ''
}
function validateField(field: keyof GuestFormData, value: string): string {
  switch (field) {
    case 'name':
      return validateName(value)
    case 'email':
      return validateEmail(value) ? '' : 'Podaj poprawny adres e-mail.'
    case 'phone':
      return validatePhone(value)
        ? ''
        : 'Numer musi mieć 9 cyfr (lub 12 znaków z numerem kierunkowym).'
    case 'ticketType':
      return value !== '' ? '' : 'Wybierz rodzaj biletu.'
  }
}

function fieldClass(error: string | undefined): string {
  if (error === undefined) return ''
  return error === '' ? 'is-valid' : 'is-invalid'
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .map(word => word[0])
    .join('')
    .toUpperCase()
}

interface GuestItemProps {
  name: string
  email: string
  phone: string
  ticketType: string
  onDelete: () => void
}

function GuestItem(props: GuestItemProps) {
  return (
    <article className="list-group-item px-0 py-3">
      <div className="d-flex align-items-center gap-3">
        <div
          className="rounded-circle bg-secondary text-white fw-bold d-flex align-items-center justify-content-center"
          style={{ width: 48, height: 48 }}
        >
          {getInitials(props.name)}
        </div>

        <div className="flex-grow-1">
          <div className="fw-semibold">{props.name}</div>
          <div className="small text-secondary">{props.email}</div>
          <div className="small text-secondary">{props.phone}</div>
        </div>

        <div className="text-end">
          <span className="badge bg-primary">{props.ticketType}</span>
          <div className="mt-2">
            <button
              className="btn btn-sm btn-outline-danger"
              type="button"
              onClick={props.onDelete}>
              Usuń
            </button>
          </div>
        </div>
      </div>
    </article>
  )
}

interface GuestFormProps {
  onAdd: (data: GuestFormData) => void
}

function GuestForm({ onAdd }: GuestFormProps) {
  const [formData, setFormData] = useState<GuestFormData>(emptyForm)
  const [errors, setErrors] = useState<FormErrors>({})

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const field = event.target.id as keyof GuestFormData
    const value = event.target.value

    setFormData(prev => ({ ...prev, [field]: value }))
    setErrors(prev => ({ ...prev, [field]: validateField(field, value) }))
  }

  function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault()

    const newErrors: FormErrors = {
      name: validateField('name', formData.name),
      email: validateField('email', formData.email),
      phone: validateField('phone', formData.phone),
      ticketType: validateField('ticketType', formData.ticketType),
    }
    setErrors(newErrors)

    const hasErrors = Object.values(newErrors).some(message => message !== '')
    if (hasErrors) return

    onAdd(formData)
    setFormData(emptyForm) 
    setErrors({}) 
  }

  return (
    <section className="card shadow-sm p-4">
      <h2 className="h5 fw-bold mb-3">Dodaj uczestnika</h2>

      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">
            Imię i nazwisko
          </label> <input type="text" id="name" className={`form-control ${fieldClass(errors.name)}`} value={formData.name} onChange={handleChange}/>
          <div className="invalid-feedback">{errors.name}</div>
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">Adres e-mail</label>
          <input type="email" id="email" className={`form-control ${fieldClass(errors.email)}`} value={formData.email} onChange={handleChange}/>
          <div className="invalid-feedback">{errors.email}</div>
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">Numer telefonu</label>
          <input type="tel" id="phone" className={`form-control ${fieldClass(errors.phone)}`} value={formData.phone} onChange={handleChange}/>
          <div className="invalid-feedback">{errors.phone}</div>
        </div>

        <div className="mb-3">
          <label htmlFor="ticketType" className="form-label">
            Rodzaj biletu
          </label>
          <select id="ticketType" className={`form-select ${fieldClass(errors.ticketType)}`} value={formData.ticketType} onChange={handleChange}>
            <option value="">Wybierz</option>
            <option value="standard">Standard</option>
            <option value="student">Student</option>
            <option value="vip">VIP</option>
            <option value="premium">Premium</option>
            <option value="speaker">Speaker</option>
          </select>
          <div className="invalid-feedback">{errors.ticketType}</div>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Dodaj
        </button>
      </form>
    </section>
  )
}

function App() {
  const [guests, setGuests] = useState<Guest[]>(initialGuests)

  const freeSeats = MAX_GUESTS - guests.length
  const isFull = freeSeats <= 0

  function addGuest(data: GuestFormData) {
    if (guests.length >= MAX_GUESTS) return

    const newId =
      guests.length > 0 ? Math.max(...guests.map(guest => guest.id)) + 1 : 1

    const newGuest: Guest = {
      id: newId,
      name: data.name.trim(),
      email: data.email.trim(),
      phone: normalizePhone(data.phone),
      ticketType: data.ticketType,
    }
    setGuests([...guests, newGuest])
  }

  function deleteGuest(id: number) {
    setGuests(guests.filter(guest => guest.id !== id))
  }

  return (
    <>
      {/* nawi */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">Event Guest Manager</span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* nagłóweek */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>

        {/* statystyki*/}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Zarejestrowani uczestnicy</div>
              <div className="display-6 fw-bold">
                {guests.length}{' '}
                <span className="fs-6 text-secondary">/ {MAX_GUESTS}</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Wolne miejsca</div>
              <div className="display-6 fw-bold text-success">{freeSeats}</div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">Dostępność wydarzenia</div>
              <div className="mt-2">
                {isFull ? (
                  <span className="badge bg-danger fs-6">Brak miejsc</span>
                ) : (
                  <span className="badge bg-success fs-6">Rejestracja otwarta</span>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* form */}
          <div className="col-lg-4">
            {isFull ? (
              <div className="alert alert-warning">
                Wszystkie miejsca zostały już zajęte!
              </div>
            ) : (
              <GuestForm onAdd={addGuest} />
            )}
          </div>

          {/* lista */}
          <div className="col-lg-8">
            <section className="card shadow-sm p-4">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h2 className="h5 fw-bold mb-0">Lista uczestników</h2>
                <span className="badge bg-primary">{guests.length}</span>
              </div>

              {/* zrobić szukanie */}

              <div className="list-group list-group-flush">
                {guests.length > 0 ? (
                  guests.map(guest => (
                    <GuestItem key={guest.id} name={guest.name} email={guest.email} phone={guest.phone} ticketType={guest.ticketType} onDelete={() => deleteGuest(guest.id)}/>
                  ))
                ) : (
                  <p>Brak uczestników.</p>
                )}
              </div>
            </section>
          </div>
        </div>

        {/* FOOTER */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>
      </main>
    </>
  )
}

export default App
