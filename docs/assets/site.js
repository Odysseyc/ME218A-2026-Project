document.querySelectorAll('table').forEach(table=>{if(!table.parentElement.classList.contains('table-wrap')){const wrap=document.createElement('div');wrap.className='table-wrap';table.before(wrap);wrap.append(table);}});
const search=document.querySelector('#file-search');if(search){search.addEventListener('input',()=>{const term=search.value.trim().toLowerCase();document.querySelectorAll('[data-file]').forEach(row=>{row.hidden=!row.dataset.file.toLowerCase().includes(term);});});}
document.querySelectorAll('[data-print]').forEach(button=>button.addEventListener('click',()=>window.print()));
