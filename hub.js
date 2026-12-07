'use strict';
const search=document.getElementById('search'),category=document.getElementById('category'),count=document.getElementById('count');
function filter(){let n=0;document.querySelectorAll('[data-search]').forEach(card=>{const show=card.dataset.search.toLowerCase().includes(search.value.trim().toLowerCase())&&(!category.value||card.dataset.category===category.value);card.hidden=!show;if(show)n++;});count.textContent=n?`${n} results`:'No matching results';}
search.addEventListener('input',filter);category.addEventListener('change',filter);filter();
