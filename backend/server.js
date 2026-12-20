
/*
  ==========================================
  CODEBUDDY - BACKEND
  ==========================================

  Imagine CodeBuddy is a restaurant.

  React Website = Customer
  Backend = Restaurant Staff
  Gemini AI = Chef

  Customer gives some code.
  Backend takes that code.
  Backend gives it to Gemini AI.
  Gemini explains the code.
  Backend sends the explanation to the customer.
*/


// ==========================================
// STEP 1: BRING OUR TOOLS
// ==========================================


// Express helps us create a backend server.
// Example: Like hiring a manager for our restaurant.
const express = require("express");


// CORS allows our frontend and backend to talk.
// Example: A customer can talk to restaurant staff.
const cors = require("cors");

// Bring the tool that limits repeated requests.
// Example: A shop limits how many orders one person can place.
const { rateLimit } = require("express-rate-limit");


// dotenv helps us read secret information from a file.
// Example: Like opening a locked notebook to read a password.
require("dotenv").config();

// Check whether our Gemini secret key is available.
// Example: Check whether we have the restaurant's phone number.
if (!process.env.GEMINI_API_KEY) {
  console.error("GEMINI_API_KEY is missing from the .env file.");
  process.exit(1);
}


// GoogleGenAI is Google's tool for talking to Gemini AI.
// Example: Like having a phone number to call our AI chef.
const { GoogleGenAI } = require("@google/genai");


// ==========================================
// STEP 2: CREATE OUR SERVER
// ==========================================


// express() creates our backend application.
// Example: We are opening our restaurant.
const app = express();


// List the websites allowed to contact our backend.
// Example: Give permission to our local website and deployed website.
const allowedOrigins = [

  // Allow our local React website.
  "http://localhost:5173",

  // Also allow Vite if it starts on port 5174.
  "http://localhost:5174",

  // Allow our deployed Render frontend.
  process.env.FRONTEND_URL

].filter(Boolean);

// Allow only the websites listed above to contact our backend.
// Example: Only approved customers can enter our restaurant.
app.use(cors({
  origin: allowedOrigins
}));

// express.json() helps our server understand JSON data.
// JSON is a way of packing information.
// Example: A customer sends their name and food order.
app.use(express.json());
 
// ==========================================
// STEP 2: LIMIT REPEATED REQUESTS
// ==========================================

// rateLimit() creates a rule to control repeated requests.
// Example: A restaurant limits how many orders one customer can place.
const limiter = rateLimit({


  // windowMs tells us how long the time period will last.
  // 15 * 60 * 1000 means 15 minutes in milliseconds.
  // Example: We count customer orders for 15 minutes.
  windowMs: 15 * 60 * 1000,


  // limit tells us how many requests are allowed.
  // Example: One customer can place 20 orders in 15 minutes.
  limit: 20,

  // standardHeaders tells our server to share information about request limits.
  // Example: A shop tells a customer how many orders they can still place.
  standardHeaders: true,

  // legacyHeaders stops our server from sending old-style limit information.
  // Example: A shop uses a new notice board instead of an old notice board.
  legacyHeaders: false,

  // message is shown when someone crosses the request limit.
  // Example: Restaurant says "Please wait before ordering again."
  message: {
    error: "Too many requests. Please try again later."
  }

});

// app.use(limiter) activates our request limit.
// Example: The restaurant starts following its order limit.
app.use(limiter);

// ==========================================
// STEP 3: CONNECT GEMINI AI
// ==========================================

// GoogleGenAI() creates a connection to Google's AI service.
// Think of it like preparing a phone to call the chef.
const ai = new GoogleGenAI({

  // apiKey is our secret password for using Gemini.
  // process.env reads the secret from our .env file.
  // We never write our real password directly here.
  apiKey: process.env.GEMINI_API_KEY

});


// ==========================================
// STEP 4: CREATE OUR FIRST TEST ADDRESS
// ==========================================


// app.get() means someone is VISITING an address.
// "/" means the main address of our backend.
// Example: Someone enters our restaurant.
app.get("/", (req, res) => {


  // res.send() sends a message back to the visitor.
  // Example: Restaurant staff says "Welcome!"
  res.send("CodeBuddy Backend is Working!");

});


// ==========================================
// STEP 5: CREATE OUR EXPLAIN CODE FEATURE
// ==========================================


// app.post() means someone is SENDING information.
// "/explain" is the address for our Explain My Code feature.
// Example: Customer sends homework to the teacher.
app.post("/explain", async (req, res) => {

  // try means: First, try to do the following work.
  // If something goes wrong, the catch section will handle it.
  try {

    // Get the code sent by our frontend.
    // Example: Receive a student's homework.
    const userCode = req.body?.code;

    // Get the programming language selected by the user.
    // Example: Ask the student whether they selected Java, Python or C.
    const language = req.body?.language || "Java";

    // Make a list of the programming languages our website supports.
    // Example: A school allows only three subjects in a particular test.
    const allowedLanguages = ["Java", "Python", "C"];

    // Check whether the selected language is present in our list.
    // Example: Check whether the student selected an allowed subject.
    if (!allowedLanguages.includes(language)) {

      // Send an error message if the language is not supported.
      // Example: Tell the student to choose one of the three allowed subjects.
      return res.status(400).json({

        // Tell the frontend what went wrong.
        // Example: Give the student a clear reason for rejection.
        error: "Please select Java, Python or C."

      });

    }

    // Check whether the user entered text.
    // Example: Reject an empty homework notebook.
    if (typeof userCode !== "string" || !userCode.trim()) {
      return res.status(400).json({
        error: "Please enter some code."
      });
    }

    // Check whether the code is too large.
    // Example: Don't accept a 500-page homework notebook.
    if (userCode.length > 20000) {
      return res.status(400).json({
        error: "Code is too long. Please enter less than 20,000 characters."
      });
    }

    // Now we ask Gemini AI to explain the user's code.
    // await means wait for Gemini to finish its work.
    // Example: Wait until the chef prepares the food.
    const response = await ai.models.generateContent({


      // This is the Gemini AI model we want to use.
      // Think of it as choosing which chef will prepare our order.
      model: "gemini-3.5-flash-lite",


      // Tell Gemini which programming language the user selected.
      // Example: Tell the teacher that the homework subject is Python.
      contents: `Explain this ${language} code in very simple English, step by step, for a beginner.

      // Clearly remind Gemini which language rules it must follow.
      // Example: A teacher checks English homework using English grammar.
      The programming language is ${language}.
      Explain the code according to ${language} rules and syntax.

      Follow these rules:
      1. Explain every important line of code.
      2. Use simple English and everyday examples.
      3. Explain difficult words in an easy way.
      4. At the end, add a heading called "Final Output".
      5. Show the expected output of the code inside a code block.
      6. If the code does not produce any output, explain that clearly.
      7. Do not make the explanation unnecessarily complicated.

      Here is the user's code:

      ${userCode}`

    });


    // Check whether Gemini has returned an answer.
    // Example: Make sure the chef has prepared the food.
    if (!response.text) {
      return res.status(502).json({
        error: "Gemini did not return an explanation."
      });
    }

// Send Gemini's answer to our frontend.
// Example: Give the prepared food to the customer.
res.json({
  message: response.text
});


  } catch (error) {


    // If something goes wrong, this section will run.
    // console.error() prints the problem in our terminal.
    // Example: Restaurant manager writes down what went wrong.
    console.error("Gemini Error:", error);


    // Send an error message back to our website.
    // 500 means something went wrong on our server.
    res.status(500).json({
      error: "Sorry, CodeBuddy could not explain the code."
    });


  }

});


/*
  ==========================================
  STEP 6: FIND ERRORS FEATURE
  ==========================================

  Imagine a teacher checking a student's homework.

  User = Student
  CodeBuddy = Teacher
  Gemini AI = Teacher's checking assistant

  Student gives some code.
  Gemini checks the code for mistakes.
  Gemini explains the mistakes and gives corrected code.
*/


// app.post() means someone is SENDING information.
// "/find-errors" is the address for our Find Errors feature.
// Example: A student gives homework to the teacher.
app.post("/find-errors", async (req, res) => {


  // try means: First, try to do the following work.
  // If something goes wrong, the catch section will handle it.
  try {
    // Get the code sent by our website.
    // Example: Receive a student's homework notebook.
    const userCode = req.body?.code;

    // Get the programming language selected by the user.
    // Example: Remember whether the student selected Java, Python or C.
    const language = req.body?.language || "Java";

    // Make a list of programming languages supported by CodeBuddy.
    // Example: A school keeps a list of subjects students can choose.
    const allowedLanguages = ["Java", "Python", "C"];

    // Check whether the selected language is supported.
    // Example: Check whether the student selected an allowed subject.
    if (!allowedLanguages.includes(language)) {

      // Stop the request if the selected language is not supported.
      // Example: Ask the student to choose a subject from the allowed list.
      return res.status(400).json({

        // Send the error message to our frontend.
        // Example: Tell the student why their selection was rejected.
        error: "Please select Java, Python or C."

      });

    }

    // Check whether the user entered valid text.
    // Example: Reject an empty notebook or a notebook without proper writing.
    if (typeof userCode !== "string" || !userCode.trim()) {

      // Send an error if the input is empty or is not text.
      // Example: Ask the student to submit proper homework.
      return res.status(400).json({
        error: "Please enter some code."
      });

}

// Check whether the code is longer than 20,000 characters.
// Example: A teacher allows only a limited number of pages.
if (userCode.length > 20000) {

  // Stop the request if the code is too long.
  // Example: Ask the student to shorten the homework.
  return res.status(400).json({
    error: "Code is too long. Please enter less than 20,000 characters."
  });

}
    // Now we ask Gemini AI to check the user's code.
    // await means wait for Gemini to finish checking.
    // Example: Wait until the teacher finishes checking homework.
    const response = await ai.models.generateContent({


      // This is the Gemini AI model we want to use.
      // Think of it as choosing which teacher will check the homework.
      model: "gemini-3.5-flash-lite",

      // Tell Gemini which language it needs to check.
      // Example: Tell the teacher that the homework is Python.
      contents: `Check the following ${language} code for errors.

      The programming language is ${language}.
      Check the code according to ${language} rules and syntax.

      Follow these rules:
      1. Find syntax errors and logical errors.
      2. Identify the exact mistake.
      3. Explain the mistake in very simple English.
      4. Show the corrected code.
      5. Explain how the correction fixes the problem.
      6. If there are no errors, clearly say "No errors found".
      7. Never invent errors that do not exist.

      Here is the user's code:

      ${userCode}`

    });

// Check whether Gemini actually sent us a result.
// Example: Make sure the teacher returned the checked homework.
if (!response.text || !response.text.trim()) {

  // Send an error if Gemini gives us an empty reply.
  // Example: Tell the student that no checked homework was returned.
  return res.status(502).json({
    error: "Gemini did not return an error-checking result."
  });

}

// Send Gemini's result to our website.
// Example: Give the checked homework back to the student.
res.json({
  message: response.text
});


  } catch (error) {


    // If something goes wrong, this section will run.
    // console.error() prints the problem in our terminal.
    // Example: The teacher writes down what went wrong.
    console.error("Find Errors Error:", error);


    // Send an error message back to our website.
    // 500 means something went wrong on our server.
    res.status(500).json({
      error: "Sorry, CodeBuddy could not check the code."
    });


  }

});


/*
  ==========================================
  STEP 7: GENERATE CODE FEATURE
  ==========================================

  Imagine a student asking a teacher to write
  a small computer program.

  Student = User
  Teacher = Gemini AI
  School helper = CodeBuddy
*/


// app.post() means someone is SENDING information.
// "/generate-code" is the address for our new feature.
// Example: A student sends a question to the teacher.
app.post("/generate-code", async (req, res) => {


  // try means: First, try to do the work.
  // If something goes wrong, catch will handle it.
  // Example: First try to solve a maths question.
  try {
    // Get the request sent by our website.
    // Example: Receive a student's question about creating a calculator.
    const userRequest = req.body?.code;

    // Get the programming language selected by the user.
    // Example: Remember whether the student selected Java, Python or C.
    const language = req.body?.language || "Java";

    // Make a list of programming languages supported by CodeBuddy.
    // Example: A school keeps a list of subjects students can choose.
    const allowedLanguages = ["Java", "Python", "C"];

    // Check whether the selected language is supported.
    // Example: Check whether the student selected an allowed subject.
    if (!allowedLanguages.includes(language)) {

      // Stop the request if the selected language is not supported.
      // Example: Ask the student to choose an allowed subject.
      return res.status(400).json({

        // Send an error message to our frontend.
        // Example: Tell the student why their selection was rejected.
        error: "Please select Java, Python or C."

      });

    }

    // Check whether the user entered proper text.
    // Example: Reject an empty notebook.
    if (typeof userRequest !== "string" || !userRequest.trim()) {

      // Send an error if the request is empty or is not text.
      // Example: Ask the student to write their question.
      return res.status(400).json({
        error: "Please enter what code you want to generate."
      });

    }

// Check whether the request is longer than 20,000 characters.
// Example: A teacher allows only a limited number of pages.
if (userRequest.length > 20000) {

  // Stop the request if it is too long.
  // Example: Ask the student to shorten the question.
  return res.status(400).json({
    error: "Request is too long. Please enter less than 20,000 characters."
  });

}


    // Check whether the user's request is too long.
    // Example: A teacher allows students to submit only 5 pages.
    if (userRequest.length > 5000) {
      // Stop the request if it contains more than 5000 characters.
      // Example: Ask the student to shorten their homework.
      return res.status(400).json({
        error: "Your request is too long. Please keep it under 5000 characters."
      });

    }


    // Now ask Gemini AI to generate the requested code.
    // await means wait until Gemini finishes its work.
    // Example: Wait until the teacher finishes writing.
    const response = await ai.models.generateContent({


      // Select the same AI model used by our other features.
      // Example: Choose which teacher will answer the question.
      model: "gemini-3.5-flash-lite",

      // Tell Gemini which language it must use to generate code.
      // Example: Tell the teacher to write the program in Python.
      contents: `Generate ${language} code for the following request:

      // Tell Gemini to follow the selected language's rules.
      // Example: A teacher follows the correct grammar for the chosen subject.
      The programming language is ${language}.
      Write the solution strictly in ${language}.

      ${userRequest}

      Follow these rules:
      1. Write beginner-friendly code.
      2. Keep the code simple and easy to understand.
      3. Add simple comments with everyday examples.
      4. Explain the code step by step.
      5. Show the complete code.
      6. Use very simple English.
      7. Do not make the program unnecessarily complicated.`

    });


    // Check whether Gemini actually generated an answer.
    // Example: Make sure the teacher has written the solution.
    if (!response.text || !response.text.trim()) {

      // Send an error if Gemini returns an empty answer.
      // Example: Tell the student that no solution was received.
      return res.status(502).json({
        error: "Gemini did not return generated code."
      });
    }
// Send Gemini's answer to our React website.
// Example: Give the completed solution to the student.
res.json({

  message: response.text

});
  
  // Catch any problem that happens while generating code.
  // Example: The restaurant manager handles a failed order.
  } catch (error) {

      // Print the actual problem in the terminal.
      // Example: Write down why the order failed.
      console.error("Generate Code Error:", error);

      // Send a safe error message to our website.
      // Example: Tell the customer that the order could not be completed.
      res.status(502).json({
        error: "Sorry, CodeBuddy could not generate the code. Please try again."

      });

    }


});

// ==========================================
// STEP 6: START OUR BACKEND SERVER
// ==========================================

// Use the port provided by Render.
// If we are working locally, use port 5000.
const PORT = process.env.PORT || 5000;


// Start our backend server.
// Example: Open our restaurant using the assigned shop number.
app.listen(PORT, () => {

  // Show the port number when our server starts.
  console.log(`CodeBuddy server running on port ${PORT}`);

});


