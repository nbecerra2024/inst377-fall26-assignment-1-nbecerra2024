function playGame() {
    const userSelection = document.game_form.game_choice.value; // getting the user's selection option from the form
    const computerOptions = ['rock','paper','scissors','spock']; // storing the possible options of the computer

    //lets us randomly choose wjhiechever option in the array for the computer options
    const randomNumber = Math.floor(Math.random()* computerOptions.length);
    const computerSelection = computerOptions[randomNumber];

    document.getElementById('userChoice').innerHTML = userSelection; //displays the user's choice on the page
    document.getElementById('computerChoice').innerHTML = computerSelection; //displays the computer's choice on the page

    //checks for the winner based on the results
    if (computerSelection == 'spock') 
    { //the computer wins if they get a spock no matter what the user chose
        document.body.style.backgroundColor = 'red';
        alert('You Lose');
    }
        // checks for a tie if they both got the same options
    else if (userSelection == computerSelection) 
    {
        document.body.style.backgroundColor = 'blue'; //background will change to blue if no one won/tied
        alert('Tie'); //shows the little alert box at the top
    }


    else if ( //checks if the user won based on the computer
            (userSelection == 'rock' && computerSelection =='scissors') || //checks if the user got rock to beat computer's scissors
            (userSelection =='paper' && computerSelection== 'rock') || //checks if the user got paper to beat computer's rock
            (userSelection == 'scissors' &&computerSelection =='paper') //checks if the user got scissors to beat computer's paper
    ){
            document.body.style.backgroundColor = 'green'; //sets backgrounf to purple if the user wins!
            alert('You Win'); 
        }
    else {
        document.body.style.backgroundColor = 'red'; //checks if user lost if they didn't get any other result
        alert('You Lose');
    }
}