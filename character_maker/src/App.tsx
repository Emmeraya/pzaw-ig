import './App.css'
import {useState} from "React"
interface CharacterProps{
  Name:string;
  Race:string;
  Class:string;
  Level:number;
  Description:string;
  Public:boolean;
}
function CharacterForm(Character:CharacterProps){
  return(
    <article className="d-flex gap-2 border-bottom py-2">
      

      <div className="flex-grow-1">
        <div className="small fw-bold">
          {Character.Name}<br/>
          {Character.Race}
        </div>

        <div className="small text-primary">
            {Character.Level}
        </div>

        <div className="d-flex align-items-center justify-content-between mt-1">
         
        </div>
      </div>
    </article>
  );
}
function App() {
    const [characters, setCharacters] = useState({
    Name:"",
    Race:"",
    Class:"",
    Level:1,
    Desc:"",
    Public:true

});
const [currentFormData, setCurrentFormData] = useState({
    Name : "",
    Race : "",
    Class: "",
    Level: 0,
    Lore: "",
    isPublic: true
  });

const [errors, setErrors] = useState([
    "Name is too long / short",
    "Race not selected",
    "Class not selected",
    "Current level is too low / high / not given"
     ]);

 function ChangeData(event : React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>, isCheckbox : boolean){
    let {name, value} = event.target;

    if(isCheckbox){
      let checkValue = event.target.checked;
      console.log(checkValue);

      setCurrentFormData(prev => ({
        ...prev,
        [name]: checkValue
      }));
    }
    else{
      setCurrentFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  }

  function ValidateFormData(){
    let validationErrors = [];
    if(currentFormData.Name.length < 3 || currentFormData.Name.length > 20){
      validationErrors.push("Name is too long / short");
    }
    if(currentFormData.Race.length == 0){
      validationErrors.push("Race not selected");
    }
    if(currentFormData.Class.length == 0){
      validationErrors.push("Class not selected");
    }
    if(currentFormData.Level > 100 || currentFormData.Level < 1 || isNaN(currentFormData.Level)){
      validationErrors.push("Current level is too low / high / not given");
    }
    if(currentFormData.Lore.length > 200){
      validationErrors.push("Lore too long");
    }
   
    setErrors(validationErrors);
  

  function SendFormData(event : React.SubmitEvent<HTMLFormElement>){
    event.preventDefault();

    if(errors.length == 0){
      setCharacters(prev => prev.concat(currentFormData));

      console.log(characters);
    }
    else{
      console.log("Fix the errors first");
    }    
  }

  return(
    <>
    <form onSubmit={SendFormData}>
      <label htmlFor='Name'>Nazwa:</label><input type="text" id="Name" value={currentFormData.Name} onChange={e => { ChangeData(e, false); ValidateFormData(); } }  /><br/>
      <label htmlFor='Race'>Rasa</label>
        <select id="Race" value={currentFormData.Race} onChange={e => { ChangeData(e, false); ValidateFormData(); } }>
          <option value="">Wybierz</option>
          <option value="Dwarf">Dwarf</option>
          <option value="Elf">Elf</option>
          <option value="Orc">Ork</option>
          <option value="Human">Człowiek</option>
        </select><br/>
        <label htmlFor='Class'>Klasa</label>
        <select id="Class"  value={currentFormData.Class} onChange={e => { ChangeData(e, false); ValidateFormData(); } }>
          <option value="">Wybierz</option>
          <option value="warrior">Wojownik</option>
          <option value="archer">Łucznik</option>
          <option value="Mage">Mag</option>
        </select><br/>
      <label htmlFor='Level'>Poziom:</label><input type="number" id="Level" value={currentFormData.Level} onChange={e => { ChangeData(e, false); ValidateFormData(); } }/><br/>
      <label htmlFor='Desc'>Opis:</label><textarea id="Desc" value={currentFormData.Lore} onChange={e => { ChangeData(e, false); ValidateFormData(); } } style={{ width:"100px", height:"50px"}} /><br/>
      <label htmlFor='Public'>Publiczna postać:</label><input type="checkbox" id="Public"  checked={currentFormData.isPublic} onChange={e => { ChangeData(e, true); ValidateFormData(); } }/><br/>
      <button type="submit">Wyślij</button>
    </form>
    
    </>
  )
}
}
export default App;
