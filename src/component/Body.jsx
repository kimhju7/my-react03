import {useState, useRef} from 'react';

function Body () {
    const [text, setText] = useState("");
    const textRef = useRef();

    const handleChang = (e) => {
        setText(e.target.value);
    };

    const handleOnClick = () => {
        if(text.length < 5){
            textRef.current.focus();
        }else {
        alert(text);
        setText("");
        }
    };
    return(
        <div>
            <input ref = {textRef} type = "text" value = {text} onChange={handleChang} />
            <button onClick={handleOnClick}>Alert Text</button>
        </div>
    );
}
export default Body;
