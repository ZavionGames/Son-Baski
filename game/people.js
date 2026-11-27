function displayOpening(show) {
  document.querySelector('#opening').hidden = !show;
  document.querySelector('#newspaper').hidden = show;
}
const orderedCast = [...cast].sort((a,b)=>a.name.localeCompare(b.name,'tr'));
function searchName(text) {
  return text.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
}
function showPeople(query) {
  const needle=searchName(query.trim());
  const matches=orderedCast.filter(person=>searchName(person.name+' '+person.role).includes(needle));
  document.querySelector('#cast-count').textContent=matches.length+' kişi';
  document.querySelector('#cast-list').innerHTML=matches.length?matches.map(person=>
    '<details class="person"><summary><strong>'+esc(person.name)+'</strong><span>'+esc(person.role)+'</span></summary><p>'+esc(person.bio)+'</p></details>'
  ).join(''):'<p>Bu aramayla eşleşen kişi bulunamadı.</p>';
}
function openPeople() {
  openBox('Karayel’in kişileri','<label for="cast-search">İsme veya göreve göre ara</label><input id="cast-search" type="search" autocomplete="off" placeholder="Örneğin Suna veya terzi"><div id="cast-count" class="tiny" aria-live="polite"></div><div id="cast-list"></div>');
  showPeople('');
  document.querySelector('#cast-search').addEventListener('input',event=>showPeople(event.target.value));
}
