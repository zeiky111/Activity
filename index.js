//Part 1: Warm-Up
 console.log("First message");
setTimeout(() => {
console.log("Second message (after 2 seconds)");
},2000);

console.log("Third message"); 

//Part 2: Fetching Data with Promises
fetch("https://official-joke-api.appspot.com/random_joke")
  .then(response => response.json())
  .then(data => {
    console.log("Joke:", data.setup);
    console.log("Punchline:", data.punchline);
  })
  .catch(error => console.error("Error:", error));

//Part 3: Using Async/Await
 async function getJokes() {
    try {
        let response = await fetch("https://official-joke-api.appspot.com/random_joke");
        let data = await response.json();
            console.log("Joke:", data.setup);
            console.log("Punchline:", data.punchline);
    } catch (error) {
        console.error("Error:", error);
    }
  }
 getJokes();