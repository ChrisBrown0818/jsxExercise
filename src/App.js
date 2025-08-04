import logo from './logo.svg';
import './App.css';
import FirstComponent from './FirstComponent.js';
import NamedComponent from './NamedComponent.js';
import Tweet from './Tweet.js';
import Person from './Person.js';
import './Person.css';

function App() {
  return (
    
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <FirstComponent/>
        <NamedComponent name="Chris" />
      </header>
        
        
        <div className="Tweet-details">
          <Tweet name="Chris" username="Cbrown58" date={'4/16/25'} message="My first message!"/>
          <Tweet name="Jerry" username ="JerrDude9000" date= {'4/16/25'} message="My second message!!" />
          <Tweet name= "Larry" username="LarryLobster47" date={'4/4/37'} message = "Hello there!!!"/>
        
        <Person name='Harrys8003324' age={17} hobbies = {['swimming', 'reading', 'writing']} />
        <Person name='Ron' age = {53} hobbies = {['biking', 'running', 'reading']}/>
        </div>
      
    </div>
    
  );
}

export default App;
