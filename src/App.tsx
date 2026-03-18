import { useEffect, useState } from "react";
import "./App.css";

const imageUrls = [
  "/blue night sky/1.jpg",
  "/blue night sky/2.jpg",
  "/blue night sky/3.jpg",
  "/blue night sky/4.jpg",
  "/blue night sky/5.jpg",
  "/blue night sky/6.jpg",
  "/blue night sky/7.jpg",
  "/blue night sky/8.jpg",
  "/blue night sky/9.jpg",
  "/blue night sky/10.jpg",
  "/blue night sky/11.jpg",
  "/blue night sky/12.jpg"
];

function random(min:number,max:number){
  return Math.random()*(max-min)+min;
}

type Bubble={
  id:number
  index:number
  left:number
  size:number
}

function createBubble(id:number,index:number):Bubble{
  return{
    id,
    index,
    left:random(0,90),
    size:random(90,150)
  }
}

function App(){

  const [bubbles,setBubbles]=useState<Bubble[]>([])

  useEffect(()=>{

    const arr:Bubble[]=[]

    for(let i=0;i<12;i++){
      arr.push(createBubble(i,i))
    }

    setBubbles(arr)

  },[])

  const recycleBubble=(id:number)=>{

    setBubbles(prev=>{

      const updated=[...prev]

      const i=updated.findIndex(b=>b.id===id)

      const nextIndex=(updated[i].index+1)%12

      updated[i]=createBubble(id,nextIndex)

      return updated

    })

  }

  return(

    <div className="container">

      <h1 className="title">Night Sky</h1>

      {bubbles.map((bubble,index)=>(

        <img
          key={bubble.id}
          src={imageUrls[bubble.index]}
          className="bubble"
          style={{
            width:bubble.size,
            height:bubble.size,
            left:`${bubble.left}%`,
            animationDelay:`${index*1.5}s`
          }}
          onAnimationEnd={()=>recycleBubble(bubble.id)}
          alt=""
        />

      ))}

    </div>

  )
}

export default App