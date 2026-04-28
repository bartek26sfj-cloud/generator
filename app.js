// Liste med komplimenter
var komplimenter = [
  "Baby, du er sterkere enn en bjørn med proteindrikk!",
  "Papi, du er så tøff at til og med steiner er sjalu!",
  "Baby, hvis du var en film, ville du vært Action-film nummer én!",
  "Papi, du er så kul at isen smelter bare av å se på deg!",
  "Baby, du løfter tyngre enn forventningene mine... og det er mye!",
  "Papi, du er så sjarmerende at til og med GPS-en vil følge deg!",
  "Baby, du er varmere enn en grill på midsommeren!",
  "Papi, du er så tøff at til og med manualvaskemaskinen er redd for deg!",
  "Baby, du er den eneste mannen som faktisk ser bra ut på mandag morgen!",
  "Papi, du er så perfekt at jeg tror du er laget i en fabrikk!",
  "Baby, koden din er så ren at jeg vil skrive den ut og henge den på veggen!",
  "Papi, du fikser bugs raskere enn jeg fikser håret mitt!",
  "Baby, du er så smart at til og med ChatGPT spør deg om hjelp!",
  "Papi, du er den eneste mannen jeg kjenner som synes Stack Overflow er romantisk lesning!",
  "Baby, loop-ene dine er like perfekte som deg... de stopper aldri!",
  "Papi, du er så rask at selv JavaScript ikke klarer å holde følge!",
  "Baby, hjertet mitt har ingen bugs... bare fordi du er i livet mitt!",
  "Papi, du er så god at koden din kompilerer på første forsøk... hvem gjør det?!",
];

// Funksjon som velger et tilfeldig kompliment og viser det på siden
function visKompliment() {
  var tilfeldig = Math.floor(Math.random() * komplimenter.length);
  document.getElementById("tekst").innerHTML = komplimenter[tilfeldig];
}
