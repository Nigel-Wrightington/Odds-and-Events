//create the empty arrays you will move data between

const evenList = [];
const oddList = [];
const numberBank = [];

//====create functions first that get called when users interact with your page====\\

//add number to numberBank function

function addNumber(newNumber) {
  numberBank.push(newNumber);

  render();
}

//sort 1 button function must grab first number in array and move it to odd or even list

function sortOne() {
  //if numberBank is empty, make this return nothing first
  if (numberBank.length === 0) {
    return;
  }
  //need a code that only sorts 1
  const newNumber = numberBank.shift();
  //sort function will be placed in here
  sortNumber(newNumber);

  //

  render();
}

//sort all button function must sort all numbers into appropriate categories

function sortAll() {
  //need code to keep looping sort code until numberBank = 0.

  while (numberBank.length > 0) {
    //sortOne() should work better here because if that works, your sortAll function will run it until
    //numberBank.length hits 0.
    sortOne();
  }

  render();
}

//create generalized sort function that will be used in each of the previous functions.

function sortNumber(newNumber) {
  if (newNumber % 2 === 0) {
    evenList.push(newNumber);
  } else if (newNumber % 2 === 1) {
    oddList.push(newNumber);
  } else {
    return NaN;
  }

  render();
}

//===component functions below will generate the UI.===\\

function numberForm() {
  const $form = document.createElement("form");
  $form.innerHTML = `
<input
          name="number"
          id="numberInput"
          type="text"
          placeholder="Number goes here..."
        />

        <button type="submit" data-action="addNumber">Add number</button>
        <button data-action="sortOne">Sort 1</button>
        <button data-action="sortAll">Sort All</button>
`;

  $form.addEventListener("submit", function (event) {
    //code below will prevent the page from reloading when submitting entries
    event.preventDefault();

    //need to research what these two below do.
    const action = event.submitter.dataset.action;
    const formData = new FormData($form);

    //make variable for user inputted number
    //we will be getting a string but we will need to convert it to a number and check if its valid.
    const userInputtedNumber = Number(formData.get("number").trim());

    //if user hits add number button without anything typed in, return adds empty string.
    if (action === "addNumber" && userInputtedNumber !== "") {
      addNumber(userInputtedNumber);
    } else if (action === "sortOne") {
      sortOne();
    } else if (action === "sortAll") {
      sortAll();
    }
    render();
  });
  return $form;
}

//this code below creates a template for all groups/lists
function numberGroup(label, items) {
  const $section = document.createElement("section");
  $section.innerHTML = `<h2>${label}</h2>
                        <ul></ul>`;
  const $ul = $section.querySelector("ul");

  items.forEach((item) => {
    const $li = document.createElement("li");
    $li.textContent = item;
    $ul.appendChild($li);
  });
  return $section;
}

numberForm();

function render() {
  //this grabs the `app` id
  const $app = document.getElementById("app");
  $app.innerHTML=``; //clears previous content

 const title = document.createElement("h1");
 title.textContent = "Odds And Events";

$app.appendChild(title);
$app.appendChild(numberForm());
$app.appendChild(numberGroup("Number Bank", numberBank));
$app.appendChild(numberGroup("Even Numbers", evenList));
$app.appendChild(numberGroup("Odd Numbers", oddList));



}


render();








