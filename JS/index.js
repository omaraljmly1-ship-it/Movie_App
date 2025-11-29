const rowContainer = document.querySelector(".row");

async function getMovie(term) {
  const response = await fetch(
    `https://api.themoviedb.org/3/${term}?api_key=eba8b9a7199efdcb0ca1f96879b83c44&language=en-US&include_adult=false`
  );
  const Data = await response.json();
  results = Data.results;
  movies = new Map(Object.entries(results));
  displayMovies(movies);
}
getMovie("movie/now_playing");


async function searchMovie(term) {
    let movie = `https://api.themoviedb.org/3/search/movie?query=${term}&api_key=a295c2fda0d44898d34830970fce7edc&language=en-US&include_adult=false`;
    let myHttp = await fetch(`${movie}`);
    if (myHttp.ok && 400 != myHttp.status) {
        let Data = await myHttp.json();
        results = Data.results;
        movies = new Map(Object.entries(results));
        displayMovies(movies);
    }
}

function getAtribute(){
  if($(this).attr("you")=="playing"){
    getMovie("movie/now_playing");
  }else if($(this).attr("you")== "Popular"){
    getMovie("movie/popular")
  }
  else if($(this).attr("you")== "Top"){
    getMovie("movie/top_rated")
  }
  else if($(this).attr("you")== "Trending"){
    getMovie("trending/movie/day")
  }
  else if($(this).attr("you")== "upcoming"){
    getMovie("movie/upcoming")
  }
}
$('.ul-types a').click(getAtribute);


document.querySelector("#search").addEventListener("input", e => {
    searchMovie(e.target.value);
    if(e.target.value == "")
    {
        getMovie("movie/now_playing");
    }
});

function displayMovies() {
  let imgPath = "https://image.tmdb.org/t/p/w500";
  let cardHTML = "";
  for ([Key, value] of movies) {
    conditions(value, imgPath);
    cardHTML += `
                <div class="col-md-12 col-lg-6 col-xl-4">
                <div class="cont-div position-relative text-white rounded-4 overflow-hidden mt-4">
                    <img src="${movieImage }" alt="" class=" w-100 rounded-2">
                    <div class="hidden-layer w-100 h-100 position-absolute top-0 p-3">
                            <div class="animation  animate__animated">
                                <h2 class="text-center title">${value[movieTit]}</h2>
                        <p class="text-center movie-dis">${movieOver}</p>
                        <ul class="p-0">
                            <li class="list-group-item p-2">
                                <p>Release Date :<span>${movieRel}</span></p>
                            </li>
                            <li class="list-group-item p-2">${stars}
                            </li>
                            <li class="list-group-item p-2 mt-1 border border-1 rounded-circle w-fit border-success">
                            ${value.vote_average.toFixed(1)}
                            </li>
                        </ul>
       </div>

                    </div>
                </div>
            </div>
    `;
  }
  rowContainer.innerHTML = cardHTML;
}

function conditions(value, imgPath) {
  findImage(value, imgPath);
  valTitle(value);
  movieDcs(value);
  dateOfRe(value);
  vote(value);
}
let movieImage ;
function findImage(value, imgPath) {

  if (value.poster_path == null && value.backdrop_path == null) {
    movieImage  = "assets/images/default-movie.jpg";
  } else if (value.poster_path  ) {
    movieImage  = `${imgPath + value.poster_path}`;
  } else if (value.hasOwnProperty(`poster_path`)) {
    movieImage  = `${imgPath + value.backdrop_path}`;
  }
}
let movieTit;
function valTitle(value) {
  if (value.hasOwnProperty("title")) {
    movieTit = "title";
  } else if (value.hasOwnProperty("name")) {
    movieTit = `name`;
  }
}

let movieOver ;
function movieDcs(value) {
  if (value.overview.length > 300) {
    movieOver  = `${value.overview.slice(0, 300)}...`;
  } else {
    movieOver  = `${value.overview}`;
  }
}
let movieRel;
function dateOfRe(value) {
  if (value.hasOwnProperty("release_date")) {
    movieRel = `${value.release_date}`;
  } else if (value.hasOwnProperty("first_air_date")) {
    movieRel = `${value.first_air_date}`;
  } else {
    movieRel = "Release Date UnKnown";
  }
}
let stars;
function vote(value) {
  const rate = value.vote_average;
  stars = "";

  // full stars
  const full = Math.floor(rate / 2);
  // half star
  const half = rate % 2 >= 1 ? 1 : 0;

  for (let i = 0; i < full; i++) {
    stars += `<i class="fa-solid fa-star text-warning fs-6"></i>`;
  }

  if (half) {
    stars += `<i class="fa-regular fa-star-half-stroke text-warning fs-6"></i>`;
  }
}
