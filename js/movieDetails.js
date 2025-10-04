let movie = {}
const PORT = 3000
const BASE_URL = `http://localhost:${PORT}/movies`

function getIdFromURL(){
    const urlParm = new URLSearchParams( window.location.search);
    return urlParm.get('id');
}
async function fetchBook(){
    const movieId = getIdFromURL();
    try {
        let response = await fetch(`${BASE_URL}/${movieId}`);
        if (!response.ok) {
            throw new Error(`Book was not found: ${response.statusText}`);
        }
        movie = await response.json();
    }catch(error){
        console.error('Error getting movie:', error);
        alert(`Error loading movie with id. Please check the console.`);
    }

}

function displayMovie(){
    let domHero = document.getElementById('hero-box')
    const infoBox = `
        <div class="container">
            <h2 class="display-5 fw-semibold mx-2">${movie.title}</h2>
            <p class="lead mx-3">Released: ${movie.year}</p>
            <p class="mx-3">${movie.description}</p>
        </div>
    `
    domHero.innerHTML = infoBox

}
function parseActors(){
    actors_list = movie.actors
    actor_dom = ``
    actors_list.forEach(actor => {
        actor_dom += `
            <div class="border rounded px-3 py-2 bg-light">
                <div class="fw-bold">${actor.name}</div>
                <small class="text-muted">${actor.role}</small>
            </div>
        `
    })

    return actor_dom
}

function displayInfo() {
    let domInfo = document.getElementById('info-box')
    const movieInfo = `
     <div class="col-md-5">
             <div>
                <div class="card h-100">
                    <div class="card-header fw-semibold">Movie Information</div>
                    <div class="card-body">
                        <p class="mb-2"><strong>Director:</strong> ${movie.director}</p>
                        <p class="mb-2"><strong>Budget:</strong> $${movie.budget}</p>
                        <p class="mb-1"><strong>Box Office:</strong> $${movie.boxOffice}</p>
                    </div>
                </div>
            </div>
      </div>
    `
    const movieCast = `
      <div class="col-md-5">
                <div class="card h-100">
                    <div class="card-header fw-semibold">Cast &amp; Crew</div>
                    <div class="card-body">
                        <p class="mb-3 fw-semibold">Main Cast:</p>
                        <div class="d-flex flex-wrap gap-3">
                            ${parseActors()}
                </div>
            </div>
        </div>      
    `
    const lowerSection = movieInfo + movieCast
    domInfo.innerHTML = lowerSection

}


async function init(){
    await fetchBook()
    displayMovie()
    displayInfo()
}

init()