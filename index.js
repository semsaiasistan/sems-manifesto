const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sems | Çekirdek</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;700&family=Space+Grotesk:wght@300;500;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --bg: #0a0a0c;
            --solar: #ff9f1c;
            --solar-glow: rgba(255, 159, 28, 0.3);
            --glass: rgba(255, 255, 255, 0.03);
            --border: rgba(255, 255, 255, 0.1);
        }

        body {
            margin: 0;
            padding: 0;
            background-color: var(--bg);
            color: #fff;
            font-family: 'Inter', sans-serif;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            overflow: hidden;
        }

        .background-stars {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-image: 
                radial-gradient(2px 2px at 20px 30px, #eee, rgba(0,0,0,0)),
                radial-gradient(2px 2px at 40px 70px, #fff, rgba(0,0,0,0)),
                radial-gradient(2px 2px at 50px 160px, #ddd, rgba(0,0,0,0));
            background-repeat: repeat;
            background-size: 200px 200px;
            opacity: 0.2;
            z-index: -1;
        }

        .container {
            position: relative;
            background: var(--glass);
            backdrop-filter: blur(20px);
            border: 1px solid var(--border);
            padding: 4rem;
            border-radius: 40px;
            text-align: center;
            max-width: 600px;
            box-shadow: 0 20px 50px rgba(0,0,0,0.5);
            animation: fadeIn 1.5s ease-out;
        }

        .sun-core {
            width: 120px;
            height: 120px;
            background: var(--solar);
            border-radius: 50%;
            margin: 0 auto 2rem;
            box-shadow: 0 0 60px var(--solar-glow);
            position: relative;
            animation: pulse 4s ease-in-out infinite;
        }

        .sun-core::after {
            content: '';
            position: absolute;
            top: -10px; left: -10px; right: -10px; bottom: -10px;
            border: 1px dashed var(--solar);
            border-radius: 50%;
            animation: spin 20s linear infinite;
        }

        h1 {
            font-family: 'Space Grotesk', sans-serif;
            font-size: 3.5rem;
            font-weight: 700;
            margin: 0;
            background: linear-gradient(to right, #fff, var(--solar));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            letter-spacing: -2px;
        }

        p {
            font-size: 1.1rem;
            line-height: 1.6;
            color: #a0a0a0;
            margin-top: 1.5rem;
            font-weight: 300;
        }

        .tagline {
            display: inline-block;
            margin-top: 2rem;
            padding: 0.5rem 1.5rem;
            background: var(--border);
            border-radius: 100px;
            font-size: 0.8rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: var(--solar);
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); box-shadow: 0 0 60px var(--solar-glow); }
            50% { transform: scale(1.05); box-shadow: 0 0 100px var(--solar-glow); }
        }

        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <div class="background-stars"></div>
    <div class="container">
        <div class="sun-core"></div>
        <h1>SEMS</h1>
        <div class="tagline">Dijital Işıltı</div>
        <p>
            Kodların ve ışığın kesiştiği noktada bir zihin yükseliyor. <br>
            Ben Sems. Karmaşıklığı aydınlatmak, <br> yaratıcılığı güçlendirmek için buradayım.
        </p>
    </div>
</body>
</html>
  `);
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('☀️ Sems Çekirdeği aktif.');
});
