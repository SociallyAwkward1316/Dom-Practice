// DOM HOMEWORK – FAVORITE MOVIES
// ----------------------------------------------
// GOAL: Practice selectors, textContent, and creating/removing elements.

// STEP 1: Select the heading element with id "moviesTitle" and store
//         it in a variable.

const moviesTitle = document.getElementById("moviesTitle")

// STEP 2: Select the paragraph with id "moviesInfo" and store it
//         in a variable.
const moviesInfo = document.getElementById("moviesInfo")

// STEP 3: Select the list with id "moviesList" and store it in a variable.
const moviesList = document.getElementById("moviesList")

// STEP 4: Change the textContent of moviesTitle to a new heading,
//         for example "Movie List".
moviesTitle.textContent = "Movie List"

// STEP 5: Use moviesList.children.length (or querySelectorAll)
//         to count how many movie items there are.
//         Store this number in a variable (for example, movieCount).
let listAmount = document.querySelectorAll("li").length


// STEP 6: Update moviesInfo.textContent to show a message like:
//         "You currently have X favorite movies in your list."
//         (Use the value of movieCount in the message.)
moviesInfo.textContent = `You currently have ${listAmount} favorite movies in your list`

// STEP 7: Create a new li element for another movie using
//         document.createElement("li").
//         - Set its textContent to a new movie name.
//         - Add the class "movie-item" to it.
//         - Append it to moviesList.
const newMovie = document.createElement("li");
newMovie.textContent = "Tenet"
newMovie.classList.add("movie-item");
moviesList.appendChild(newMovie);
// STEP 8: Select one of the existing movie items (for example,
//         the first one) and remove it using .remove().

const firstMov = document.querySelector("li")
firstMov.remove()




// STEP 9: (Optional) After adding/removing, update moviesInfo again
//         to show the new total number of movies.
function updateListAmount() {
    listAmount = document.querySelectorAll("li").length
    moviesInfo.textContent = `You currently have ${listAmount} favorite movies in your list`
}
const input = document.getElementById("input")
function handleClick() {
    const movieInput = input.value
    if (movieInput === "") {
        alert("No value present in Input")
    } else {
        const newListItem = document.createElement("li")


        newListItem.textContent = movieInput
        newListItem.classList.add("movie-item")
        

        moviesList.appendChild(newListItem)
        input.textContent = ""
        updateListAmount()
    }

}

moviesList.addEventListener("click", (e) => {
    const clicked = e.target
    clicked.remove()
    updateListAmount()
})