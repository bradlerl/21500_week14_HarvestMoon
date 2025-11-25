$(document).ready(function() {
    $.ajax({
        url: "https://bradlerl.github.io/21500_week14_HarvestMoonInfo/harvestmoon.json",
        method: "GET",
        dataType: "json",
        success: function(data) {
            let htmlContent = "";
            $.each(data, function(index, game) {
                htmlContent += `
                <div class="game-card">
                    <h2>${game.title}</h2>
                    <p><strong>Release:</strong> ${game.release}</p>
                    <p><strong>Platform:</strong> ${game.platform}</p>
                    <p>${game.description}</p>
                </div>
                `;
            });
            $("#game-list").html(htmlContent); 
        },
        error: function() {
            $("#game-list").html("<p>Unable to load Harvest Moon data.</p>");
        }
    });
});