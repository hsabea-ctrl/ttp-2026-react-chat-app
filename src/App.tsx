//import 

const Message = ({text}) => {
    return <>
    <p>
    {text}
    </p> 
    </>;

}



const App= () => {
//
//business logic 
//
const messages = [
    "Africa ",
    "Asia",
    "North America",

]; 

    return <> 
    <h1>
        Chatroom
    </h1>
    {
        messages.map(
            (text)=> <Message text ={text} /> 
        )
    }



    <p>
        helllo world 
    </p>

    <p>
    this is a test message
    </p>

    <input /> 
    <button>
        send
    </button>

    </>;
}

export default App; 