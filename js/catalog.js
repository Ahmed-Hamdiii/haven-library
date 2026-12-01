/* Catalog search, filtering, sorting, and borrowing actions */
document.addEventListener("DOMContentLoaded",()=>{
 const search=document.getElementById("searchInput"),category=document.getElementById("categoryFilter"),availability=document.getElementById("availabilityFilter"),sort=document.getElementById("sortSelect"),grid=document.getElementById("catalogGrid");
 [...new Set(getBooks().map(b=>b.category))].sort().forEach(c=>category.add(new Option(c,c)));
 function render(){let books=getBooks();const q=search.value.trim().toLowerCase();if(q)books=books.filter(b=>b.title.toLowerCase().includes(q)||b.author.toLowerCase().includes(q));if(category.value)books=books.filter(b=>b.category===category.value);if(availability.value)books=books.filter(b=>(isBookBorrowed(b.id)?"borrowed":"available")===availability.value);switch(sort.value){case"title-asc":books.sort((a,b)=>a.title.localeCompare(b.title));break;case"title-desc":books.sort((a,b)=>b.title.localeCompare(a.title));break;case"year-desc":books.sort((a,b)=>b.year-a.year);break;case"year-asc":books.sort((a,b)=>a.year-b.year);break;default:books.sort((a,b)=>(b.addedAt||"").localeCompare(a.addedAt||""));}document.getElementById("resultCount").textContent=`Showing ${books.length} ${books.length===1?"book":"books"}`;grid.innerHTML=books.length?books.map(b=>bookCard(b)).join(""):`<div class="empty-state"><div class="empty-icon">⌕</div><h3>No books found</h3><p>Try another title, author, or filter.</p><button class="button button-light" id="emptyClear">Clear filters</button></div>`;}
 [search,category,availability,sort].forEach(el=>el.addEventListener(el===search?"input":"change",render));
 document.getElementById("clearFilters").onclick=()=>{search.value="";category.value="";availability.value="";sort.value="featured";render();};
 grid.addEventListener("click",e=>{const b=e.target.closest("[data-borrow]");if(b)borrowBook(b.dataset.borrow);});
 grid.addEventListener("click",e=>{if(e.target.id==="emptyClear"){document.getElementById("clearFilters").click();}});
 render();
});
