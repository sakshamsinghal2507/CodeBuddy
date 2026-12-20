
/*
  Hello!
  This is our main website file.
  We write what we want to show on our website here.
*/

// Bring useState so our website can remember what the user types.
import { useState } from 'react'

// Bring a tool that makes AI answers look neat.
import ReactMarkdown from 'react-markdown'

// Bring our design file here.
import './App.css'

// Store the backend address in one place.
// Example: Keep the restaurant's address in one notebook.
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


// Make our website.
function App() {

  // Make an empty box named code, like an empty school notebook.
  // useState helps React remember what the user types.
  const [code, setCode] = useState('')

  // Make an empty box named explanation.
  // This box will store the answer given by Gemini.
  const [explanation, setExplanation] = useState('')

  // Make a box named isLoading.
  // It remembers whether CodeBuddy is currently working.
  // Example: A shop puts a "Please Wait" sign when preparing an order.
  const [isLoading, setIsLoading] = useState(false)


  // Remember which programming language the user selects.
  // Example: Remember whether the student wants Java, Python or C.
  const [selectedLanguage, setSelectedLanguage] = useState("Java")


  // This function runs when the user clicks Clear.
  // Example: Pressing an eraser removes everything from a whiteboard.
  const handleClear = () => {

  // Empty the code input box.
  // Example: Erase the homework written on the board.
  setCode("")

  // Empty the previous AI answer.
  // Example: Erase the teacher's previous explanation.
  setExplanation("")

}


  /*
    STEP 1: EXPLAIN MY CODE

    This function sends our code to Gemini for explanation.
    Example: Like giving homework to a teacher.
  */
  const handleExplain = async () => {

    // Check whether the user has written any code.
    // trim() removes extra spaces.
    if (code.trim() === '') {

      // Show a message if the box is empty.
      setExplanation("Please enter your code first!")

      // Stop here because there is no code to explain.
      return
    }

    try {

      // Tell React that CodeBuddy has started working.
      // Example: A restaurant puts up a "Preparing your order" sign.
      setIsLoading(true)

      // Send the user's code to our backend.
      // Example: Give homework to the teacher.
      const response = await fetch(`${API_URL}/explain`, {

        // POST means we are sending information.
        method: "POST",

        // Tell the backend that we are sending JSON.
        headers: {
          "Content-Type": "application/json"
        },

        // Send both the code and selected language to the backend.
        // Example: Tell the teacher both the homework and the subject.
        body: JSON.stringify({
          code: code,
          language: selectedLanguage
        })

        })

      // Receive Gemini's answer.
      const data = await response.json()

      // Check whether the backend returned an error.
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong!")
      }

      // Show Gemini's explanation on our website.
      setExplanation(data.message)

    
    } catch (error) {

      // Print the actual problem in the terminal.
      // Example: The restaurant manager checks what went wrong.
      console.error("Error:", error)

      // Check whether the backend connection failed.
      // Example: The restaurant cannot contact its delivery person.
      if (error.message === "Failed to fetch") {

        // Show a simple message instead of a technical error.
        setExplanation("Unable to connect. Please try again.")

      } else {

        // Show a general message for other unexpected problems.
        // Example: Something went wrong with the order.
        setExplanation("Something went wrong. Please try again.")

      }

    } finally {

      // Tell React that CodeBuddy has finished working.
      // Example: The restaurant removes its "Please Wait" sign.
      setIsLoading(false)

    }

  }


  /*
    STEP 2: FIND ERRORS

    This function sends our code to Gemini to find mistakes.
    Example: Like giving homework to a teacher for checking.
  */
  const handleFindErrors = async () => {

    // Check whether the user has written any code.
    // Example: A teacher cannot check an empty notebook.
    if (code.trim() === '') {

      // Show a message if the code box is empty.
      setExplanation("Please enter your code first!")

      // Stop here because there is no code to check.
      return
    }

    try {

      // Tell React that CodeBuddy has started working.
      // Example: A teacher starts checking the student's homework.
      setIsLoading(true)

      // Send the user's code to the backend's Find Errors feature.
      // Example: Give your homework to a teacher to find mistakes.
      const response = await fetch(`${API_URL}/find-errors`, {

        // POST means we are sending information.
        method: "POST",

        // Tell the backend that our information is JSON.
        headers: {
          "Content-Type": "application/json"
        },

        // Send the code and selected language to the backend.
        // Example: Tell the teacher the homework and its subject.
        body: JSON.stringify({
          code: code,
          language: selectedLanguage
        })

        })

      // Receive Gemini's answer.
      const data = await response.json()

      // Check whether something went wrong.
      if (!response.ok) {
        throw new Error(data.error || "Something went wrong!")
      }

      // Show the mistakes and corrected code on our website.
      setExplanation(data.message)

    
    } catch (error) {

      // Show the actual problem in the terminal.
      // Example: The teacher checks why the homework could not be checked.
      console.error("Find Errors Error:", error)

      // Check whether the backend connection failed.
      // Example: The teacher cannot contact the school office.
      if (error.message === "Failed to fetch") {

        // Show a simple connection error message.
        setExplanation("Unable to connect. Please try again.")

      } else {

        // Show a simple message for other unexpected errors.
        setExplanation("Something went wrong. Please try again.")

      }

    } finally {

      // Tell React that CodeBuddy has finished working.
      // Example: The teacher removes the "Please Wait" sign.
      setIsLoading(false)

    }

  }
    

  /*
    ==========================================
    STEP 3: GENERATE CODE
    ==========================================

    This function asks Gemini AI to write new code.

    User = Student
    CodeBuddy = School helper
    Gemini AI = Teacher

    Example:
    Student asks: Write a program to add two numbers.
    Teacher writes the program.
  */

  // Create a function to generate new code.
  // async means this function may take some time to finish.
  const handleGenerateCode = async () => {

    // Check whether the user has entered a request.
    // Example: A teacher needs a question before giving an answer.
    if (code.trim() === '') {

      // Show a message if the input box is empty.
      setExplanation("Please enter what code you want to generate!")

      // Stop the function because there is no request.
      return

    }


    // try means first try to complete the work.
    // Example: First try to solve the student's question.
    try {

      // Tell React that CodeBuddy has started working.
      // Example: A restaurant starts preparing a customer's order.
      setIsLoading(true)

      // Send the user's request to the backend's Generate Code feature.
      // Example: Ask a teacher to write a sample homework solution.
      const response = await fetch(`${API_URL}/generate-code`, {

        // POST means we are sending information.
        // Example: Sending a letter to someone.
        method: "POST",

        // Tell the backend that our information is in JSON format.
        // Example: Put the letter inside a properly labelled envelope.
        headers: {
          "Content-Type": "application/json"
        },

        // Send the request and selected language to the backend.
        // Example: Tell the teacher what program to write and in which language.
        body: JSON.stringify({
          code: code,
          language: selectedLanguage
        })
        })
      // Receive the answer sent by our backend.
      // Example: Receive the teacher's completed homework solution.
      const data = await response.json()

      // Check whether the backend has sent an error.
      // Example: Check whether the teacher could complete the work.
      if (!response.ok) {

        // Show the error message if something went wrong.
        throw new Error(data.error || "Something went wrong!")

      }


      // Save Gemini's answer in our explanation box.
      // Example: Put the teacher's answer in our notebook.
      setExplanation(data.message)


    
    } catch (error) {

      // Show the actual problem in the terminal.
      // Example: The teacher checks why the work could not be completed.
      console.error("Generate Code Error:", error)

      // Check whether the backend connection failed.
      // Example: The restaurant cannot contact its delivery person.
      if (error.message === "Failed to fetch") {

        // Show a simple connection error message.
        setExplanation("Unable to connect. Please try again.")

      } else {

        // Show a simple message for other unexpected errors.
        setExplanation("Something went wrong. Please try again.")

      }

    } finally {

      // Tell React that CodeBuddy has finished working.
      // Example: The restaurant removes its "Please Wait" sign.
      setIsLoading(false)

    }
  
  }


  // Create a function to copy Gemini's complete answer.
  // Example: Copy the teacher's notes into our notebook.
  const handleCopyResult = async () => {

    // Check whether Gemini has provided an answer.
    // Example: We cannot copy an empty notebook.
    if (!explanation) {
      return
    }

    // Copy the answer into the computer's clipboard.
    // Example: Like copying text using Ctrl + C.
    await navigator.clipboard.writeText(explanation)

    // Show a message that the answer was copied.
    // Example: Tell the student "Your notes are copied!"
    alert("Result copied successfully!")

  }

  // Everything written inside return will show on the screen.
  return (

    // Make one big box for our whole website.
    <div className="app-container">


      {/* STEP 3: Make the top part of our website. */}
      <header className="header">

        {/* Write our website name. */}
        <h2>CodeBuddy</h2>

        {/* Write what our website does. */}
        <span>AI Coding Assistant</span>

      </header>


      {/* STEP 4: Make the main part of our website. */}
      <main className="main-content">

        {/* Write a big heading. */}
        <h1>Your AI Coding Assistant</h1>

        {/* Write a small line below the heading. */}
        <p>Write, understand and debug your code with AI.</p>

        {/* STEP 56: Let the user choose a programming language. */}

        {/* This label tells the user what to select. */}
        <label htmlFor="language">Choose Programming Language:</label>

        {/* This dropdown shows the available languages. */}
        <select
          id="language"

          // Show the language currently selected by the user.
          value={selectedLanguage}

          // Remember the new language when the user selects one.
          onChange={(event) => setSelectedLanguage(event.target.value)}
        >
          {/* These are the three available languages. */}
          <option value="Java">Java</option>
          <option value="Python">Python</option>
          <option value="C">C</option>
        </select>


        {/* STEP 5: Make three feature boxes. */}
        <div className="features">


          {/* First feature: Explain My Code. */}
          <div
            className="feature-card"

            // Disable this card while CodeBuddy is working.
            // Example: A shop temporarily closes while preparing an order.
            style={{ pointerEvents: isLoading ? 'none' : 'auto' }}


            // When clicked, call our Explain function.
            onClick={handleExplain}
          >

            {/* Write the box name. */}
            <h3>Explain My Code</h3>

            {/* Explain what this box does. */}
            <p>Understand your code step by step.</p>

          </div>


          {/* Second feature: Find Errors. */}
          <div
            className="feature-card"

            // Disable this card while CodeBuddy is working.
            // Example: A shop temporarily closes while preparing an order.
            style={{ pointerEvents: isLoading ? 'none' : 'auto' }}

            // When clicked, call our Find Errors function.
            onClick={handleFindErrors}
          >

            {/* Write the box name. */}
            <h3>Find Errors</h3>

            {/* Explain what this box does. */}
            <p>Find and understand coding mistakes.</p>

          </div>


          {/* Third feature: Generate Code. */}
          <div
            className="feature-card"

            // Disable this card while CodeBuddy is working.
            // Example: A shop temporarily closes while preparing an order.
            style={{ pointerEvents: isLoading ? 'none' : 'auto' }}

            // When clicked, call our Generate Code function.
            // Example: Ask the teacher to write a new program.
            onClick={handleGenerateCode}
          >

            {/* Write the box name. */}
            <h3>Generate Code</h3>

            {/* Explain what this box does. */}
            <p>Create code with AI assistance.</p>

          </div>


        </div>


        {/* STEP 6: Make a box for writing code. */}
        <div className="code-input-section">

          {/* Write the box name. */}
          <h2>Try Your Code</h2>

          {/* Make a place where people can write code. */}
          <textarea

            // Show the saved code here.
            value={code}

            // Save new words whenever someone types.
            onChange={(event) => setCode(event.target.value)}

            // Show a hint when the box is empty.
            placeholder="Paste or write your code here..."

          ></textarea>


          
          {/* STEP 7: Make the Explain My Code button. */}
          <button

            // When clicked, send the code for explanation.
            // Example: Ask the teacher to explain your homework.
            onClick={handleExplain}
          >

            {/* Write the button name. */}
            Explain My Code

          </button>

          {/* STEP 8: Make the Find Errors button. */}
          <button

            // When clicked, send the code for error checking.
            // Example: Ask the teacher to find mistakes in homework.
            onClick={handleFindErrors}
          >

            {/* Write the button name. */}
            Find Errors

          </button>

          {/* STEP 9: Make the Generate Code button. */}
          <button

            // When clicked, ask Gemini to generate new code.
            // Example: Ask the teacher to write a new program.
            onClick={handleGenerateCode}
          >

            {/* Write the button name. */}
            Generate Code

            </button>

            {/* STEP 26: Create our Clear button. */}
            {/* Example: Like an eraser that removes writing. */}

            <button

              // Give this button a special CSS name.
              // Example: Put a name tag on our school bag.
              className="clear-button"

              // Run handleClear when someone clicks this button.
              // Example: Pressing an eraser removes writing.
              onClick={handleClear}

            >
              {/* Show the button name. */}
              Clear

            </button>

          {/* Make a box to show Gemini's answer. */}
          <div className="result-box">
            {/* STEP 22: Show a loading message while CodeBuddy is working. */}
            {isLoading && (
              // Show this message only when CodeBuddy is working.
              // Example: A restaurant displays "Preparing your order".
              <p className="loading-message">
                CodeBuddy is thinking...
              </p>
            )}

            {/* Show Gemini's answer in a neat format.
                Example: Like arranging a teacher's notes neatly. */}
            <ReactMarkdown>{explanation}</ReactMarkdown>

            {/* Make a button to copy Gemini's complete answer. */}
            {/* Example: Like a button that copies notes into our notebook. */}
            {explanation && (
              <button onClick={handleCopyResult}>
                Copy Result
              </button>
            )}

          </div>


        </div>


      </main>


    </div>

  )
}


// Let other files use our website.
export default App
