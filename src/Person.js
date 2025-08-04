import './Person.css';



const Person = (props) => {
    let reply;
    //let hobbies = [];
    if(props.age > 18 ) {
        reply="Please go vote!"
    } else (
        reply = "You must be 18"
    )
    
    
    return (
        <div className='Person-details'>
            <p>Learn some information about this person:</p>
        
            <p>Hello my name is {props.name.slice(0,6)} and I am {props.age} years old!</p>
        
            <p>My hobbies include:</p>
                <ul>
                    {props.hobbies.map(hobby => <li>{hobby}</li>)}
                </ul>
            <h3>{reply}</h3>
        </div>
    ) 
}

export default Person;