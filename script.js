function openLetter() {
  document.querySelector('.envelope').style.display = 'none';
  document.querySelector('.hint').style.display = 'none';
  document.getElementById('letter').style.display = 'block';
}

function showSecondLetter() {
  document.getElementById('secondLetter').style.display = 'block';
}