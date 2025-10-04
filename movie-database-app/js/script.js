
const PORT = 3000;
const BASE_URL = `http://localhost:${PORT}/movies`;
let movie_data = [];
const directors = [];

async function fetchMovies() {
    try {
        let res = await fetch(BASE_URL)
        if (!res.ok) {
            throw new Error(`Failed to Get movies: ${res.statusText}`);
        }
        movie_data = await res.json();
    } catch (error) {
        console.error('Error loading movies:', error);
        alert('Error loading movies. Please check the console.');
    }
}


function displayMovies() {
    let movie_dom = document.getElementById("movie-table-body")
    movie_dom.innerHTML = '';

    const sel = document.getElementById("directors-select");
    const selectedIndex = sel ? sel.selectedIndex : 0;

    movie_data.forEach(movie => {
        const director = movie['director'];
        if (directors.indexOf(director) === -1) {
            directors.push(director);
        }


        if (selectedIndex > 0 && director !== sel.value) return;

        const movie_info = `
            <td class="movie-title">${movie['title']}</td>
            <td>${director}</td>
            <td>${movie['year']}</td>
            <td>$${movie['boxOffice']}</td>
            <td>${movie['actors'][0]['name']}</td>
            <td class="text-center">
                <div class="d-grid gap-1">
                    <a href="movieDetails.html?id=${movie.id}" class="btn btn-info btn-sm text-white">View Details</a>
                    <button class="btn btn-danger btn-sm delete-btn" data-id="${movie.id}">Delete</button>
                </div>
            </td>
        `;

        let movie_tr = document.createElement('tr');
        movie_tr.innerHTML = movie_info;
        movie_dom.appendChild(movie_tr);
    });

    loadDirectors();
}

function loadDirectors() {
    const selection_box = document.getElementById("directors-select");
    if (!selection_box) return;

    const current = selection_box.value || "ALL";
    selection_box.innerHTML = '<option value="ALL">Show All Directors</option>';
    directors.sort().forEach(function(director) {
        const opt = document.createElement('option');
        opt.value = director;           // value wrapped properly
        opt.textContent = director;
        selection_box.appendChild(opt);
    });

    if (current === "ALL" || directors.indexOf(current) !== -1) {
        selection_box.value = current;
    } else {
        selection_box.value = "ALL";
    }
}


function validateMovieForm() {
    let isValid = true;
    const currentYear = new Date().getFullYear();

    document.querySelectorAll('.invalid-feedback ul').forEach(ul => {
        ul.innerHTML = '';
    });
    document.querySelectorAll('.form-control').forEach(input => {
        input.classList.remove('is-invalid');
    });

    const title = document.getElementById('title').value.trim();
    const year = document.getElementById('year').value.trim();
    const desc = document.getElementById('desc').value.trim();
    const director = document.getElementById('director').value.trim();
    const budget = document.getElementById('budget').value.trim();
    const box = document.getElementById('box').value.trim();
    const lead = document.getElementById('lead').value.trim();
    const role = document.getElementById('role').value.trim();

    const titleErrors = [];
    if (!title || title.length < 3) {
        titleErrors.push('At least 3 characters');
    }
    if (titleErrors.length > 0) {
        displayErrors('title', titleErrors);
        isValid = false;
    }
    const yearErrors = [];
    if (!year) {
        yearErrors.push('From 1880 to current year');
    } else {
        const yearNum = parseInt(year);
        if (isNaN(yearNum) || yearNum < 1880 || yearNum > currentYear) {
            yearErrors.push('From 1880 to current year');
        }
    }
    if (yearErrors.length > 0) {
        displayErrors('year', yearErrors);
        isValid = false;
    }
    const descErrors = [];
    if (desc && (desc.length < 10 || desc.length > 500)) {
        descErrors.push('At least 10 characters but not more than 500');
    }
    if (descErrors.length > 0) {
        displayErrors('desc', descErrors);
        isValid = false;
    }
    const directorErrors = [];
    if (!director || director.length < 3) {
        directorErrors.push('At least 3 characters');
    }
    if (directorErrors.length > 0) {
        displayErrors('director', directorErrors);
        isValid = false;
    }
    const budgetErrors = [];
    if (budget) {
        const budgetNum = parseFloat(budget);
        if (isNaN(budgetNum) || budgetNum < 1 || budgetNum > 1000) {
            budgetErrors.push('Must be a number (1 to 1000 Million)');
        }
    }
    if (budgetErrors.length > 0) {
        displayErrors('budget', budgetErrors);
        isValid = false;
    }

    const boxErrors = [];
    if (box) {
        const boxNum = parseFloat(box);
        if (isNaN(boxNum)) {
            boxErrors.push('Must be a valid number');
        }
    }
    if (boxErrors.length > 0) {
        displayErrors('box', boxErrors);
        isValid = false;
    }

    const leadErrors = [];
    if (!lead) {
        leadErrors.push('Must be at least 2 words and more than 3 characters');
    } else {
        const words = lead.split(/\s+/).filter(word => word.length > 0);
        if (lead.length <= 3 || words.length < 2) {
            leadErrors.push('Must be at least 2 words and more than 3 characters');
        }
    }
    if (leadErrors.length > 0) {
        displayErrors('lead', leadErrors);
        isValid = false;
    }
    const roleErrors = [];
    if (!role || role.length < 3) {
        roleErrors.push('Must be at least 3 characters');
    }
    if (roleErrors.length > 0) {
        displayErrors('role', roleErrors);
        isValid = false;
    }

    return isValid;
}

function displayErrors(fieldId, errors) {
    const field = document.getElementById(fieldId);
    const errorContainer = document.getElementById(`${fieldId}-errors`);

    if (field && errorContainer) {
        field.classList.add('is-invalid');
        const ul = errorContainer.querySelector('ul');
        if (ul) {
            errors.forEach(error => {
                const li = document.createElement('li');
                li.textContent = error;
                ul.appendChild(li);
            });
        }
    }
}


async function addMovie() {
    if (!validateMovieForm()) {
        return;
    }

    const title = document.getElementById('title').value.trim();
    const year = document.getElementById('year').value.trim();
    const desc = document.getElementById('desc').value.trim();
    const director = document.getElementById('director').value.trim();
    const budget = document.getElementById('budget').value.trim();
    const box = document.getElementById('box').value.trim();
    const lead = document.getElementById('lead').value.trim();
    const role = document.getElementById('role').value.trim();

    const newMovie = {
        title: title,
        year: parseInt(year),
        description: desc || '',
        director: director,
        budget: budget ? `${budget}` : '',
        boxOffice: box ? `${box}` : '',
        actors: [
            {
                name: lead,
                role: role
            }
        ]
    };

    try {
        const response = await fetch(BASE_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newMovie)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const createdMovie = await response.json();

        await fetchMovies();
        displayMovies();
        const successDiv = document.getElementById('form-success');
        successDiv.classList.remove('d-none');
        setTimeout(() => successDiv.classList.add('d-none'), 5000);
        document.getElementById('movie-form').reset();
        document.querySelectorAll('.form-control').forEach(input => {
            input.classList.remove('is-invalid');
        });

    } catch (error) {
        console.error('Error adding movie:', error);
        alert('Error adding movie. Please check the console for details.');
    }
}

document.getElementById('add-btn').addEventListener('click', function(e) {
    e.preventDefault();
    addMovie();
});

document.getElementById('movie-form').addEventListener('reset', function() {
    document.querySelectorAll('.form-control').forEach(input => {
        input.classList.remove('is-invalid');
    });
    document.querySelectorAll('.invalid-feedback ul').forEach(ul => {
        ul.innerHTML = '';
    });
});


async function deleteMovie(movieId) {
    if (!confirm('Are you sure you want to delete this movie?')) {
        return;
    }

    try {
        const DELETE_URL = `${BASE_URL}/${movieId}`;
        alert('Delete:' + DELETE_URL);
        const response = await fetch(DELETE_URL, {
            method: 'DELETE'
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        console.log('Movie deleted:', movieId);

        // Refresh the movies list
        await fetchMovies();
        displayMovies();

        alert('Movie deleted successfully!');

    } catch (error) {
        console.error('Error deleting movie:', error);
        alert('Error deleting movie. Please check the console for details.');
    }
}

// Add event listener for delete buttons
document.addEventListener('click', function(e) {
    if (e.target && e.target.classList.contains('delete-btn')) {
        const movieId = e.target.getAttribute('data-id');
        deleteMovie(movieId);
    }
});

async function init() {
    await fetchMovies();
    console.log(directors)
    displayMovies();
    const selection_box = document.getElementById("directors-select");
    if (selection_box) {
        selection_box.onchange = function () {
            displayMovies();
        };
    }

    document.getElementById('clear-filter').onclick = function () {
        document.getElementById('directors-select').value = 'ALL';
        displayMovies();
    };
}

init()




