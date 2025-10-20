function fun() {
  const userInput = document.getElementById('userNameId').value.trim();
  
  
  localStorage.setItem('saved', userInput);
  console.log(userInput);

  document.querySelector('.pId').innerHTML = `User Input is: ${userInput}`;

  if (!userInput) {
    alert("Please enter a name before saving.");
    return;
  }

  alert(`Saved as: ${userInput}`);

  document.querySelector('.addButton').innerHTML = 'Added';

  document.querySelector('.removeButton').innerHTML = 'Remove';


};
  
  const savedValue = localStorage.getItem('saved');
  console.log(savedValue);

  document.querySelector('.pId').innerHTML = savedValue;


function removefunc() {
  //alert("Are you sure you want to remove the name?");
  localStorage.removeItem('saved');
  console.clear();
  document.querySelector('.pId').innerHTML = `User Input is: ${''}`;

  document.querySelector('.removeButton').innerHTML = 'Removed';

  document.querySelector('.addButton').innerHTML = 'Add';

};



if (savedValue === null) {
  document.querySelector('.pId').innerHTML = `User Input is: ${''}`;
}else {
  document.querySelector('.pId').innerHTML = `User Input is: ${savedValue}`;

  document.querySelector('.addButton').innerHTML = 'Added';
};
