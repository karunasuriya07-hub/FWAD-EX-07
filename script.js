
const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");

const shapeSelect = document.getElementById("shape");
const colorPicker = document.getElementById("color");

canvas.addEventListener("click", function(event) {

    const rect = canvas.getBoundingClientRect();

    const x = (event.clientX - rect.left) * canvas.width / rect.width;
    const y = (event.clientY - rect.top) * canvas.height / rect.height;

    const shape = shapeSelect.value;
    const color = colorPicker.value;

    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 4;

    if (shape === "circle") {
        ctx.beginPath();
        ctx.arc(x, y, 50, 0, 2 * Math.PI);
        ctx.stroke();
    }

    else if (shape === "rectangle") {
        ctx.strokeRect(x - 60, y - 40, 120, 80);
    }

    else if (shape === "square") {
        ctx.strokeRect(x - 45, y - 45, 90, 90);
    }

    else if (shape === "triangle") {
        ctx.beginPath();
        ctx.moveTo(x, y - 50);
        ctx.lineTo(x - 50, y + 40);
        ctx.lineTo(x + 50, y + 40);
        ctx.closePath();
        ctx.stroke();
    }

    else if (shape === "line") {
        ctx.beginPath();
        ctx.moveTo(x - 60, y);
        ctx.lineTo(x + 60, y);
        ctx.stroke();
    }

    else if (shape === "smiley") {
        // Draw face
        ctx.beginPath();
        ctx.arc(x, y, 50, 0, 2 * Math.PI);
        ctx.stroke();

        // Draw left eye
        ctx.beginPath();
        ctx.arc(x - 18, y - 15, 5, 0, 2 * Math.PI);
        ctx.fill();

        // Draw right eye
        ctx.beginPath();
        ctx.arc(x + 18, y - 15, 5, 0, 2 * Math.PI);
        ctx.fill();

        // Draw smile
        ctx.beginPath();
        ctx.arc(x, y + 5, 25, 0, Math.PI);
        ctx.stroke();
    }

});

function clearCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}
