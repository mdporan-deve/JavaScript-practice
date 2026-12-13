import { useState } from "react"

 const App = () => {
  const [num, setNum] = useState(0)
  
 const incremNum=()=>{
            setNum(num+1)
          }
const decremNum=()=>{
  // if(num>0){
  //         setNum(num-1);
  //         }
  num>0?setNum(num-1):setNum(0);
        }

  return (
    <div className="bg-blue-400 h-screen w-screen flex justify-center items-center ">
      <div className="bg-blue-500 h-100 w-90 rounded-2xl flex justify-center items-center">
        <div className="flex flex-col justify-center gap-7 items-center">
        <h2 className="text-white font-bold text-8xl  text-center mb-10">{num}</h2>
        <div>
          <button onClick={incremNum}
           className="h-13 w-30 bg-gray-300 text-green-500 font-bold text-[18px] px-3 m-3 rounded-md active:scale-95 cursor-pointer">Increment</button>
          <button onClick={decremNum}  className="h-13 w-30 bg-gray-300 text-yellow-500 font-bold text-[18px] px-3 rounded-md active:scale-95 m-3 cursor-pointer">Decrement</button>
        </div>
        <button onClick={()=>{
          setNum(0)
        }} className="h-10 w-25 bg-gray-300 text-red-500 rounded-md active:scale-95 px-5 font-bold text-[18px] cursor-pointer">Reset</button>
        </div>

      </div>
    </div>
  )
}
export default App