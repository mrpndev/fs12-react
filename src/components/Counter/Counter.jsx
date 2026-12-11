import React, { useState } from 'react'

export default function Counter() {
	
	/* 
		? useState()
		* one of React hooks
		* it binds variable to a function
		* the function is bound to state
		* which is bound to virtualDOM
		* if the variable changes, the DOM refreshes
		* this is one way data binding (hydration)
		* syntax:
		* let [variableName, setVariableName] = useState(initialValue)
	*/

	// let [count, setCount] = useState(() => {
	// 	console.log("runs once")
	// 	return 0
	// })

	// runs every time
	let [count, setCount] = useState(0)
	// count holds the value, setCount is used to change the value

	return (
		<div className='counter-container'>
			{/* callback inside setState fx gives access to prevValue */}
			<button onClick={() => setCount(prevValue => prevValue - 1)}>-</button>
			<span>{count}</span>
			<button onClick={() => setCount(count + 1)}>+</button>
		</div>
	)
}
