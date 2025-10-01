var global_data;
const apiKey = "f5a02459";

const container = document.createElement("div");
container.style.border = "1px solid black";
async function getMovies() {
	
	let movie = "Shrek";

	const response = await fetch(`https:\\www.omdbapi.com\?apikey=${apiKey}&s=${movie}`);
	let a = `testi $f{apiKey}dsfdfds`
    const data = await response.json();

	console.log(data);

	console.log(data.Response);

	global_data = data;
	let test = `testi teksti`;

	const container = document.createElement("div");
    container.id = "movieContainer";
    document.body.appendChild(container);

	
    // Add each movie as a separate element inside the container
    data.Search.forEach(movie => {
        const movieDiv = document.createElement("div");
        movieDiv.textContent = `${movie.Title} (${movie.Year})`;
		movieDiv.textContent = `${movie.Poster} ${movie.Title} (${movie.Year})`;
        container.appendChild(movieDiv);
	});
}	

getMovies().then(() => {
	console.log("testi");
	for (const movie of global_data.Search) {
		var year = movie.Year
		console.log(year);
		

	}



});