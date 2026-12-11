import React, { useState } from 'react'

/* 
	? Props
	* object
	* allows you to move data from parent to child component
	* (we can cheat to go from child to parent)
	* it uses attribute and a parameter to get it done
	* are immutable (cannot be changed)
	* we can travel child to parent by encapsulating inside of a function
	* useState's setState is perfect for it!
*/

export default function Welcome({ studentNames, setStudentNames }) {
	// console.log(props)
	// we destructured properties from props to make code cleaner
	
	/* 
		? Return (render) statement rules
		* no returns
		* no conditionals other than ternaries
		* no loops
	*/

	return (
		<div>
			{studentNames.map((s, i) => <h3 key={i}>Welcome, {s}</h3>)}
			<button onClick={() => setStudentNames(prev => prev.slice(0, -1))}>Pop</button>
		</div>
	)
}
