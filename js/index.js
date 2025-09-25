 const crops = [
      { id: 1, name: "Maize", planting_season: "March to May", harvesting_time: "90 to 120 days", recommended_fertilizers: "Apply 150 kg N, 75 kg P₂O₅, and 40 kg K₂O per hectare." },
      { id: 2, name: "Wheat", planting_season: "October to December", harvesting_time: "120 to 150 days", recommended_fertilizers: "Apply 120 kg N, 60 kg P₂O₅, and 30 kg K₂O per hectare." },
      { id: 3, name: "Rice", planting_season: "June to July", harvesting_time: "100 to 130 days", recommended_fertilizers: "Apply 100 kg N, 50 kg P₂O₅, and 25 kg K₂O per hectare." },
      { id: 4, name: "Soybeans", planting_season: "May to June", harvesting_time: "80 to 100 days", recommended_fertilizers: "Apply 50 kg N, 30 kg P₂O₅, and 20 kg K₂O per hectare." },
      { id: 5, name: "Potatoes", planting_season: "March to April", harvesting_time: "90 to 120 days", recommended_fertilizers: "Apply 200 kg N, 100 kg P₂O₅, and 150 kg K₂O per hectare." },
      { id: 6, name: "Tomatoes", planting_season: "February to March", harvesting_time: "70 to 90 days", recommended_fertilizers: "Apply 150 kg N, 75 kg P₂O₅, and 100 kg K₂O per hectare." },
      { id: 7, name: "Cabbage", planting_season: "January to February", harvesting_time: "60 to 80 days", recommended_fertilizers: "Apply 100 kg N, 50 kg P₂O₅, and 70 kg K₂O per hectare." },
      { id: 8, name: "Carrots", planting_season: "March to April", harvesting_time: "70 to 90 days", recommended_fertilizers: "Apply 80 kg N, 40 kg P₂O₅, and 60 kg K₂O per hectare." },
      { id: 9, name: "Onions", planting_season: "February to March", harvesting_time: "90 to 110 days", recommended_fertilizers: "Apply 120 kg N, 60 kg P₂O₅, and 80 kg K₂O per hectare." },
      { id: 10, name: "Lettuce", planting_season: "March to April", harvesting_time: "50 to 70 days", recommended_fertilizers: "Apply 70 kg N, 30 kg P₂O₅, and 40 kg K₂O per hectare." }
    ];

    const cropList = document.getElementById("cropList");
    const seasonFilter = document.getElementById("seasonFilter");
    const searchInput = document.getElementById("searchInput");
    const modal = document.getElementById("modal");
    const modalBody = document.getElementById("modalBody");
    const closeModal = document.getElementById("closeModal");

    function renderCrops(data) {
      cropList.innerHTML = '';
      if (data.length === 0) {
        cropList.innerHTML = '<p>No crops match your criteria.</p>';
        return;
      }

      data.forEach(crop => {
        const card = document.createElement("div");
        card.className = "crop-card";
        card.innerHTML = `
          <h3>${crop.name}</h3>
          <p><strong>Planting:</strong> ${crop.planting_season}</p>
          <p><strong>Harvest:</strong> ${crop.harvesting_time}</p>
        `;
        card.addEventListener("click", () => showDetails(crop));
        cropList.appendChild(card);
      });
    }

    function showDetails(crop) {
      modalBody.innerHTML = `
        <h2>${crop.name}</h2>
        <p><strong>Planting Season:</strong> ${crop.planting_season}</p>
        <p><strong>Harvesting Time:</strong> ${crop.harvesting_time}</p>
        <p><strong>Recommended Fertilizers:</strong><br>${crop.recommended_fertilizers}</p>
      `;
      modal.style.display = "flex";
    }

    closeModal.addEventListener("click", () => {
      modal.style.display = "none";
    });

    window.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.style.display = "none";
      }
    });

    seasonFilter.addEventListener("change", filterAndRender);
    searchInput.addEventListener("input", filterAndRender);

    function filterAndRender() {
      const season = seasonFilter.value;
      const query = searchInput.value.toLowerCase();

      const filtered = crops.filter(crop => {
        const seasonMatch = season === "All" || crop.planting_season.toLowerCase().includes(season.toLowerCase());
        const nameMatch = crop.name.toLowerCase().includes(query);
        return seasonMatch && nameMatch;
      });

      renderCrops(filtered);
    }

    renderCrops(crops);









