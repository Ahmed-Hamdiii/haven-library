/* Seed data and localStorage helpers */
const STORAGE_KEYS = { books: "haven_books_v1", loans: "haven_loans_v1", role: "haven_role_v1", member: "haven_member_v1" };
const SEED_BOOKS = [
{id:"b01",title:"The Midnight Library",author:"Matt Haig",category:"Fiction",year:2020,description:"Between life and death there is a library, and within that library, the shelves go on forever. Every book offers a chance to try another life you could have lived.",cover:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&auto=format&fit=crop",addedAt:"2026-11-25"},
{id:"b02",title:"Atomic Habits",author:"James Clear",category:"Self Development",year:2018,description:"A practical guide to building good habits, breaking bad ones, and making small changes that lead to remarkable results.",cover:"https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=700&auto=format&fit=crop",addedAt:"2026-11-24"},
{id:"b03",title:"Dune",author:"Frank Herbert",category:"Science Fiction",year:1965,description:"Set on the desert planet Arrakis, Dune is the story of Paul Atreides and a sweeping struggle for power, survival, and destiny.",cover:"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700&auto=format&fit=crop",addedAt:"2026-11-22"},
{id:"b04",title:"Educated",author:"Tara Westover",category:"Biography",year:2018,description:"A memoir about a young woman who leaves her survivalist family and discovers the transformative power of education.",cover:"https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=700&auto=format&fit=crop",addedAt:"2026-11-20"},
{id:"b05",title:"The Design of Everyday Things",author:"Don Norman",category:"Design",year:2013,description:"A classic exploration of how thoughtful design makes everyday objects intuitive, usable, and a pleasure to interact with.",cover:"https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=700&auto=format&fit=crop",addedAt:"2026-11-18"},
{id:"b06",title:"Sapiens",author:"Yuval Noah Harari",category:"History",year:2011,description:"A sweeping account of humankind, from early humans to the revolutions that shaped our societies and the world we inhabit.",cover:"https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=700&auto=format&fit=crop",addedAt:"2026-11-17"},
{id:"b07",title:"The Alchemist",author:"Paulo Coelho",category:"Fiction",year:1988,description:"A young shepherd travels in search of treasure and discovers the importance of listening to the heart and following a dream.",cover:"https://images.unsplash.com/photo-1513001900722-370f803f498d?w=700&auto=format&fit=crop",addedAt:"2026-11-15"},
{id:"b08",title:"Clean Code",author:"Robert C. Martin",category:"Technology",year:2008,description:"A handbook of practical principles for writing readable, maintainable code and creating software that is easier to understand.",cover:"https://images.unsplash.com/photo-1532012197267-da84d127e765?w=700&auto=format&fit=crop",addedAt:"2026-11-12"},
{id:"b09",title:"A Brief History of Time",author:"Stephen Hawking",category:"Science",year:1988,description:"Stephen Hawking explores the big questions of cosmology, from the nature of time to black holes and the origins of the universe.",cover:"https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=700&auto=format&fit=crop",addedAt:"2026-11-10"},
{id:"b10",title:"Pride and Prejudice",author:"Jane Austen",category:"Classic",year:1813,description:"A witty and enduring novel of manners, family, first impressions, and the unexpected turns of love in Regency England.",cover:"https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=700&auto=format&fit=crop",addedAt:"2026-11-08"},
{id:"b11",title:"The Creative Act",author:"Rick Rubin",category:"Creativity",year:2023,description:"A generous meditation on the creative process, inviting readers to notice the world with curiosity and bring ideas into being.",cover:"https://images.unsplash.com/photo-1455390582262-044c6414c932?w=700&auto=format&fit=crop",addedAt:"2026-11-05"},
{id:"b12",title:"Deep Work",author:"Cal Newport",category:"Self Development",year:2016,description:"A guide to focused success in a distracted world, explaining why sustained concentration matters and how to cultivate it.",cover:"https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=700&auto=format&fit=crop",addedAt:"2026-11-02"},
{id:"b13",title:"The Hobbit",author:"J.R.R. Tolkien",category:"Fantasy",year:1937,description:"Bilbo Baggins is swept into an unexpected adventure filled with dwarves, dragons, riddles, and the courage to go beyond the familiar.",cover:"https://images.unsplash.com/photo-1518373714866-3f1478910cc0?w=700&auto=format&fit=crop",addedAt:"2026-10-30"},
{id:"b14",title:"Thinking, Fast and Slow",author:"Daniel Kahneman",category:"Psychology",year:2011,description:"An illuminating tour of the two systems that shape how we think, make choices, and judge the world around us.",cover:"https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=700&auto=format&fit=crop",addedAt:"2026-10-28"}
];
const SEED_LOANS = [
{id:"l01",bookId:"b03",member:"Alex Morgan",borrowedAt:"2026-11-26",returnedAt:null},
{id:"l02",bookId:"b08",member:"Jamie Lee",borrowedAt:"2026-11-23",returnedAt:null},
{id:"l03",bookId:"b04",member:"Sam Taylor",borrowedAt:"2026-11-19",returnedAt:"2026-11-24"}
];
function clone(value){return JSON.parse(JSON.stringify(value));}
function getBooks(){const raw=localStorage.getItem(STORAGE_KEYS.books);return raw?JSON.parse(raw):clone(SEED_BOOKS);}
function getLoans(){const raw=localStorage.getItem(STORAGE_KEYS.loans);return raw?JSON.parse(raw):clone(SEED_LOANS);}
function saveBooks(items){localStorage.setItem(STORAGE_KEYS.books,JSON.stringify(items));}
function saveLoans(items){localStorage.setItem(STORAGE_KEYS.loans,JSON.stringify(items));}
function getRole(){return localStorage.getItem(STORAGE_KEYS.role)||"member";}
function setRole(role){localStorage.setItem(STORAGE_KEYS.role,role);}
function getMember(){return localStorage.getItem(STORAGE_KEYS.member)||"Alex Morgan";}
function setMember(name){localStorage.setItem(STORAGE_KEYS.member,name);}
function isBookBorrowed(bookId){return getLoans().some(l=>l.bookId===bookId&&!l.returnedAt);}
function resetDemoData(){saveBooks(clone(SEED_BOOKS));saveLoans(clone(SEED_LOANS));setRole("member");setMember("Alex Morgan");}
function makeId(prefix){return prefix+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,6);}
