import { useState, useRef } from "react";

export default function player() {

    const playerName = useRef();
    const [interedPlayerName, setInteredPlayerName ] = useState(null);
    

 function handleClick () {
    setInteredPlayerName(playerName.current.value);
    playerName .current.value
}

   return (
<section id="player">
    <h2>Welcome { interedPlayerName ??  'unknown entity'}</h2>
    <p>
        <input
         ref={playerName}
          type="text" />
        <button onClick={handleClick}>Set Name</button>
    </p>
</section>
    );
}