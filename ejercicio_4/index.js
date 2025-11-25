function Movie(id, title, genre) {
    this.id = id;
    this.title = title;
    this.genre = genre;
    this.ratings = [];

}

Movie.prototype.average = function () {
    if (this.ratings.length > 0) {
        return Math.sqrt(this.ratings);
    } else return `No ratings for ${this.title} yet`
}
Movie.prototype.addRating = function (score) {
    if (score > 0 && score <= 10) {
        this.ratings.push(score);
        console.log(`Rating added to ${this.title}`)
    } else console.log(`Invalid rating for ${this.title}`)
}
Movie.prototype.info = function () {
    console.log(`Muestra: Movie: ${this.title} | Genre: ${this.genre} | Avg rating: ${this.average()}`)
}

let movies = [
    new Movie(1, "Inception", "Sci-Fi"),
    new Movie(2, "Coco", "Animation"),
    new Movie(3, "Gladiator", "Action")
];
let id = 1
searchForId = movies.find((movie) => movie.id === id)
filterForGenre = movies.filter((movie) => movie.genre === "Animation")
titles = movies.map((movie) => movie.title)
mediaMovies = movies.reduce((total, movie) => {if(movie.ratings > 0)return total += movie.average(); else return total += 0;},0);
console.log(searchForId);
console.log(filterForGenre)
console.log(titles);
console.log(mediaMovies);
