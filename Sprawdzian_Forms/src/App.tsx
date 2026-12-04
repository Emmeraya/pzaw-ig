import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import {useState} from 'react';

interface GuestProps{
  key:number,
  name:string,
  email:string,
  phone:string,
  ticketType:string
}
const initialGuests = [
  {
    id: 1,
    name: "Anna Kowalska",
    email: "anna@example.com",
    phoneNo: "+48501123456",
    ticketType: "standard",
  },
  {
    id: 2,
    name: "Jan Nowak",
    email: "jan@example.com",
    phoneNo: "+48602123456",
    ticketType: "vip",
  },
  {
    id: 3,
    name: "Maria Wiśniewska",
    email: "maria@example.com",
    phoneNo: "+48603123456",
    ticketType: "student",
  },
   
];
function GuestItem(props:GuestProps){
  return(
    <article className="list-group-item px-0 py-3">

                  <div className="d-flex align-items-center gap-3">

                    <div className="flex-grow-1">
                      <div className="fw-semibold">
                        {props.name}
                      </div>
                      <div className="small text-secondary">
                        {props.email}
                      </div>
                      <div className="small text-secondary">
                        {props.phone}
                      </div>
                    </div>

                    <div className="text-end">
                      <span className="badge bg-primary">
                        {props.ticketType}
                      </span>
                      <div className="mt-2">
                        <button className="btn btn-sm btn-outline-danger" type="button">
                          Usuń
                        </button>
                      </div>
                    </div>

                  </div>

                </article>
  )
}

function App() {
   const [users, setUsers]=useState(initialGuests);
  const [errors, setErrors] = useState([
  
     ]);
  const [currentFormData, setCurrentFormData] = useState({
    id:initialGuests.length+1,
    name: "",
    email: "",
    phoneNo: "",
    ticketType:""
  });
console.log(currentFormData);
function onSubmit(event : React.SubmitEvent<HTMLFormElement>){
    event.preventDefault();
    if(errors.length == 0 && users.length<10){
     setUsers([... users, currentFormData]);
      alert("YES")
    }
    else{
      console.log("Fix the errors first");
    }    
  }

   function handleChange(event : React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>){
    let {id, value} = event.target;

      setCurrentFormData(prev => ({
        ...prev,
        [id]: value
      }));
    
  }
    function ValidateFormData(){
    let validationErrors = [];
    if(currentFormData.name.length < 3){
      validationErrors.push("Name is too short");
    }
    if(currentFormData.name.length == 0){
      validationErrors.push("nie ma nazwiska.");
    }
    if(currentFormData.ticketType.length == 0){
      validationErrors.push("nie ma typu biletu.");
    }
    if(currentFormData.phoneNo.length !=9){
      validationErrors.push("sprawdź numer telefonu.");
    }
    
  console.log(validationErrors);
    setErrors(validationErrors);
  }

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand fw-bold">
            Event Guest Manager
          </span>
          <span id="authorName" className="text-white-50">
            NAZWISKO IMIĘ
          </span>
        </div>
      </nav>

      <main className="container pb-5">
        {/* <!-- HEADER --> */}
        <div className="mb-4">
          <h1 className="h3 fw-bold">Zarządzanie uczestnikami</h1>
          <p className="text-secondary">
            Zarządzaj listą gości i rejestruj nowych uczestników wydarzenia.
          </p>
        </div>


        {/* <!-- STATISTICS --> */}
        <div className="row g-3 mb-4">
          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Zarejestrowani uczestnicy
              </div>
              <div className="display-6 fw-bold">
                {initialGuests.length} <span className="fs-6 text-secondary">/ 10</span>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Wolne miejsca
              </div>
              <div className="display-6 fw-bold text-success">
                {10-initialGuests.length}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow-sm p-3">
              <div className="text-secondary small">
                Dostępność wydarzenia
              </div>
              <div className="mt-2">
                <span className="badge bg-success fs-6">
                  Rejestracja otwarta
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4">
          {/* <!-- REGISTRATION FORM --> */}
          <div className="col-lg-4">
            {users.length<10 ? (
            <section className="card shadow-sm p-4">
              <h2 className="h5 fw-bold mb-3">
                Dodaj uczestnika
              </h2>

              <form onSubmit={onSubmit}>
                <label htmlFor='name'>Imie i Nazwisko: </label><input type="text" id="name" value={currentFormData.name} onChange={e => { handleChange(e); ValidateFormData(); } }  /><br/>
                <label htmlFor='email'>Email:</label><input type="email" id="email" value={currentFormData.email} onChange={e => { handleChange(e); ValidateFormData(); } }/><br/>
                <label htmlFor='phoneNo'>Numer Telefonu:</label><input type="tel" id="phoneNo" value={currentFormData.phoneNo} onChange={e => { handleChange(e); ValidateFormData(); } }/><br/>
                <label htmlFor='ticketType'>tyb biletu</label>
                <select id="ticketType" value={currentFormData.ticketType} onChange={e => { handleChange(e); ValidateFormData(); } }>
                  <option value="">Wybierz</option>
                  <option value="Standard">Standard</option>
                  <option value="Student">Student</option>
                  <option value="VIP">VIP</option>
                  <option value="Premium">Premium</option>
                  <option value="Speaker">Speaker</option>
                </select><br/>
                <button type="submit">Wyślij</button>
              </form>
            </section>):("")}
          </div>


          {/* <!-- GUEST LIST --> */}
          <div className="col-lg-8">

            <section className="card shadow-sm p-4">
              <div className="d-flex justify-content-between
                            align-items-center mb-3">
                <h2 className="h5 fw-bold mb-0">
                  Lista uczestników
                </h2>
                <span className="badge bg-primary">
                  {users.length}
                </span>

              </div>

              {/* <!-- SEARCH AND FILTER --> */}
              {/* <div className="row g-2 mb-4">

                <div className="col-md-7">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Szukaj uczestnika..."
                  />
                </div>

                <div className="col-md-5">
                  <select className="form-select">
                    <option>Wszystkie bilety</option>
                    <option>Standard</option>
                    <option>Student</option>
                    <option>VIP</option>
                    <option>Premium</option>
                    <option>Speaker</option>
                  </select>
                </div>

              </div> */}


              {/* <!-- GUEST ITEMS --> */}
              <div className="list-group list-group-flush">

                {/* <!-- GUEST rendering --> */}
                {
                  users.length>0 ? 
                  (users.map(guest => <GuestItem key={guest.id} name={guest.name} email={guest.email} phone={guest.phoneNo} ticketType={guest.ticketType} />))
                  :(<p>Brak uczestników spełniających kryteria wyszukiwania.</p>)
                }
              </div>
             
            </section>

          </div>

        </div>


        {/* <!-- FOOTER --> */}
        <footer className="text-center text-secondary small mt-5">
          Event Guest Manager &copy; 2026
        </footer>

      </main>
    </>
  )
}

export default App
