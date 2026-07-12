async function detectVisitor() {
  const countryEl = document.getElementById("country");
  const currencyEl = document.getElementById("currency");

  try {
    const res = await fetch(
      "https://api.visitorapi.com/api/?pid=zRrvdhQbOcgRnvh7LANO"
    );
    const data = await res.json();

    countryEl.textContent = `${data.countryName} (${data.countryCode})`;
    currencyEl.textContent = data.currencies[0] || "unknown";
  } catch (err) {
    countryEl.textContent = "unavailable";
    currencyEl.textContent = "unavailable";
    console.warn("VisitorAPI error:", err);
  }
}

detectVisitor();
