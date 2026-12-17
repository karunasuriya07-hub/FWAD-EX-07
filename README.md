EX-07 JavaScript Drawing Application

AIM:

To design a web application to draw different Shapes using HTML5 Canvas and JavaScript.

DESIGN STEPS:

Step 1:
Create an HTML5 web page with a Canvas element for drawing the shapes.

Step 2:
Set the width and height of the Canvas and define its drawing area.

Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

Step 4:
Use different colors and drawing methods to create the shapes.

Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

PROGRAM:
"""
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>JavaScript Drawing Application</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1>JavaScript Drawing Application</h1>

    <div class="toolbar">
        <label>Select Shape:</label>
        <select id="shape">
            <option value="circle">Circle</option>
            <option value="rectangle">Rectangle</option>
            <option value="square">Square</option>
            <option value="triangle">Triangle</option>
            <option value="line">Line</option>
            <option value="smiley">Smiley Face</option>
        </select>

        <label>Color:</label>
        <input type="color" id="color" value="#0066ff">

        <button onclick="clearCanvas()">Clear Canvas</button>
    </div>

    <canvas id="drawingCanvas" width="800" height="450">
        Your browser does not support HTML5 Canvas.
    </canvas>

    <script src="script.js"></script>
</body>
</html>
"""

OUTPUT

RESULT
Thus the program for creating different shapes using HTML5 Canvas graphics is successfully executed.
