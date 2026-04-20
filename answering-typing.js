// GET ANSWER --------------------
/**
 * Grabs the 'path' attribute from a#pronounce-sound 
 * and extracts the last segment after the hyphen.
 */
function getPathSegment() {
  const element = document.querySelector('a#pronounce-sound');
  
  if (!element) {
    console.error("Element a#pronounce-sound not found.");
    return null;
  }

  const path = element.getAttribute('path');
  
  if (!path) {
    console.warn("Attribute 'path' is missing on the element.");
    return null;
  }

  // Splits by '-' and returns the last item in the array
  const segments = path.split('-');
  const lastPart = segments.pop();

  console.log("Extracted segment:", lastPart);
  return lastPart;
}




// ENTER ANSWER -------------------
const input = document.querySelector('input#choice');
const word = getPathSegment(); // what the word actually is here

function simulateTyping(element, text) {
  element.focus();
  element.value = ""; // Clear existing
  
  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    
    // Simulate keydown
    element.dispatchEvent(new KeyboardEvent('keydown', { key: char, bubbles: true }));
    // Simulate keypress
    element.dispatchEvent(new KeyboardEvent('keypress', { key: char, bubbles: true }));
    
    // Update value
    element.value += char;
    
    // Simulate input (the most important for modern frameworks)
    element.dispatchEvent(new Event('input', { bubbles: true }));
    
    // Simulate keyup
    element.dispatchEvent(new KeyboardEvent('keyup', { key: char, bubbles: true }));
  }
  
  // Finally, trigger change
  element.dispatchEvent(new Event('change', { bubbles: true }));
}

if (input) {
  simulateTyping(input, word);
  console.log("Typing simulation complete for:", word);
} else {
  console.error("Input #choice not found");
}