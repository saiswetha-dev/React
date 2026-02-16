import logo from './logo.svg';
import './App.css';
import Person from './components/Person';
import DigitalClock from './components/DigitalClock';

function App() {
  return (
    <div className="App">
     <h1>Person Details</h1>
     <div>
      <Person name={"Swetha"} age={"28"}/>
      <DigitalClock/>
     </div>
    </div>
  );
}

export default App;
