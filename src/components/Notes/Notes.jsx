// rfce or rfc
import React from 'react'

function Notes() {
	let title = "React"
	let date = new Date

	return (
		<>
			<h1 className='header'>Intro to {title}</h1>
			<p>Today's Date: {String(new Date)}</p>
			<ul>
				<li>SPA Single Page Application</li>
				<li>Component based</li>
				<li>Virtual DOM</li>
				<li>Function component - holds logic</li>
				<li>Return - acts like a render</li>
				<li>Return can return only ONE element</li>
				<li>uses JSX which is syntactic sugar of HTML & JS mangled up together - templating</li>
			</ul>
		</>
	)
}

// module.exports = Notes
export default Notes