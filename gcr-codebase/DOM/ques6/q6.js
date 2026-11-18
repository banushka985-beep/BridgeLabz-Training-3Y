const searchInput = document.getElementById('searchInput');
const tableBody = document.getElementById('studentTableBody');
const noResultsRow = document.getElementById('noResultsRow');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  const dataRows = Array.from(tableBody.querySelectorAll('tr')).filter(row => row.id !== 'noResultsRow');
  
  let visibleCount = 0;

  dataRows.forEach((row) => {
    const rowText = row.textContent.toLowerCase();
    const isMatch = rowText.includes(query);

    row.style.display = isMatch ? '' : 'none';
    if (isMatch) visibleCount++;
  });

  noResultsRow.style.display = visibleCount === 0 ? 'table-row' : 'none';
});