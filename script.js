const searchInput    = document.getElementById('searchInput');    // the text box
const itemList       = document.getElementById('itemList');       // the <ul>
const noResults      = document.getElementById('noResults');      // "no results" div
const noResultsQuery = document.getElementById('noResultsQuery'); // the <span> inside it
const countBadge     = document.getElementById('countBadge');     // live count pill


const allItems = Array.from(itemList.querySelectorAll('.list-item'));


// ── Step 2: Helper function — Highlight matched text ─────────────
/**
 * highlightMatch()
 *
 * @param {string} name  - the full fruit name (original casing)
 * @param {string} query - what the user typed in the search box
 * @returns {string}     - HTML string with highlights applied
 */
function highlightMatch(name, query) {
  // If query is empty, return the name as-is (no highlighting needed)
  if (!query) return name;


  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  
  const regex = new RegExp(`(${escaped})`, 'gi');

  
  return name.replace(regex, `<span class="highlight">$1</span>`);
}


function filterItems() {

  const query = searchInput.value.trim().toLowerCase();


  let visibleCount = 0;

  // Loop through EVERY list item
  allItems.forEach(function(item, index) {

    // Each <li> has a data-name attribute with the plain fruit name.
  
    const name      = item.getAttribute('data-name');
    const nameLower = name.toLowerCase();   // lowercase for comparison

    // Check if the fruit name contains the search query.
   
    const isMatch = nameLower.includes(query);

    if (isMatch) {
      // ── SHOW this item ──────────────────────────────────────

      // Remove the "hidden" CSS class so the item becomes visible again
      item.classList.remove('hidden');

    
      const labelEl = item.querySelector('.item-label');
      labelEl.innerHTML = highlightMatch(name, query);

     
      item.style.animationDelay = `${Math.min(index * 30, 200)}ms`;

      // Count this item as visible
      visibleCount++;

    } else {
      // ── HIDE this item ──────────────────────────────────────

      // Adding the "hidden" class applies "display: none" via CSS,
      // which removes the item from the layout completely.
      item.classList.add('hidden');

      // Reset the label back to plain text (remove any highlight spans)
      const labelEl = item.querySelector('.item-label');
      labelEl.textContent = name;  // .textContent is safe — no HTML injection
    }

  }); // end forEach

  // ── Step 4: Update the live count badge ──────────────────────
  // The badge in the top-right of the input shows how many items are showing.
  countBadge.textContent = visibleCount;

  // ── Step 5: Show or hide the "No results" message ────────────
  if (visibleCount === 0) {
    // Nothing matched — make the message visible
    noResults.style.display = 'block';

   
    noResults.style.animation = 'none';
    void noResults.offsetWidth;  // force the browser to reflow (animation reset trick)
    noResults.style.animation = '';

    // Insert the typed query into the message text
   
    noResultsQuery.textContent = `"${searchInput.value.trim()}"`;

  } else {
    // At least one item matched — hide the no-results message
    noResults.style.display = 'none';
  }

} // end filterItems()


searchInput.addEventListener('input', filterItems);

searchInput.focus();