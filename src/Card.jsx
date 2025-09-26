import Count from './Count'
import CountButton from './CountButton'
import ButtonContainer from './ButtonContainer'
import ResetButton from './ResetButton'
import Title from './Title'

import {useState,useEffect} from 'react'

export default function Card() {
  const [count, setCount] = useState(0);
  const locked = count === 5 ? true : false;


  useEffect(()=> {
    const handleKeyDown = (event) => {
      if(event.code === "Space"){
       if(locked){
        setCount(5);
        return
       }
       setCount(count + 1);
    }
  }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
     window.removeEventListener('keydown', handleKeyDown)
    };
      
  }, [count])

  return (
    <div className={`card ${locked ? 'card--limit' : ''}`}>
      {/* { locked ? <p>Limit buy pro for 5</p> : <Title />} */}
      <Title locked={locked} />
      <Count count={count} />
      <ResetButton setCount={setCount} />
      <ButtonContainer>
        <CountButton type="minus" setCount={setCount} locked={locked} />
        <CountButton type="plus" setCount={setCount} locked={locked} />
      </ButtonContainer>
    </div>
  )
}
