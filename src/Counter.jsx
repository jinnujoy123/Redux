import React, { useRef } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, incrementByAmount, reset } from './redux/counterSlice'

function Counter() {

  // to select state from redux storage
const {count}=useSelector(state=>state.counterReducer)
const dispatch=useDispatch()
const inputRef=useRef()

const handleAmount=()=>{
  if(inputRef.current.value){
    dispatch(incrementByAmount(+inputRef.current.value))
  }else{
    alert("Input valid amount")
  }
}

  return (
    <div>
       <div className='text-center py-5 border rounded shadow m-5'>
      <h1>Counter</h1>

      <h2 className='text-danger py-2'>{count}</h2>

      <button onClick={()=>dispatch(increment())} className='btn btn-success mx-2 px-5 text-light'  >Increment</button>
      <button onClick={()=>dispatch(reset())}  className='btn btn-secondary mx-2 px-5 text-light'>Reset</button>
      <button onClick={()=>dispatch(decrement())}  className='btn btn-warning mx-2 px-5 text-light'>Decrement</button>
       <div className="my-4">
        <input ref={inputRef}  type="text" placeholder='Incremented counter Amount' className=' w-25 rounded-2 border shadow py-1 px-1 mx-2 mt-3'/>
        <button onClick={handleAmount} className='btn btn-primary'>Increment By Amount</button>
        </div>
    </div>
    </div>
  )
}

export default Counter
