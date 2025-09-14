

getMovie = () => {
      
    clearSearch();

    const errorMsg = document.getElementById('errorMsg');
    let movieName = document.getElementById('movieInput');    

    if(movieName.value.trim().length == 0){
        errorMsg.classList.remove('hidden');
        errorMsg.innerText = "Please enter Movie Name!";
    }
    else
    {
        let api ='https://www.omdbapi.com/?apikey=61e576a4&t='+movieName.value;     


        fetch(api)
            .then((data)=>  {
                    if (!data.ok) {
                        clearSearch();
                        showErrorMessage(`HTTP error! Status: ${data.status}`);
                    }
                    return data.json();

            }).then((data) => {

                if(data.Error && data.Error.trim().length > 0){
                    clearSearch();
                    showErrorMessage(data.Error, data.Error);
                }
                else{
                    document.getElementById('poster').src = data.Poster;
                    document.getElementById('title').innerText = data.Title;
                    document.getElementById('desc').innerText = data.Plot;
                    movieName.value = '';
                }
            })
            .catch(error => {
                    clearSearch();
                    showErrorMessage(error);
            });
    }
};


clearAll = () => {
    clearSearch();
    document.getElementById('movieInput').value = '';
};

clearSearch = () => {
    errorMsg.classList.add('hidden');
    document.getElementById('poster').src = '';
    document.getElementById('title').innerText = '';
    document.getElementById('desc').innerText = '';
};

showErrorMessage = (error, errorMessage = "Oops... something went wrong, try again !!") => {
    errorMsg.classList.remove('hidden');
    errorMsg.innerText = errorMessage;
    console.log(error);
};