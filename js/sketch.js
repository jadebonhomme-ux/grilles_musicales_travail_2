let grille = 20;
let marge = 20;
let sound, amp, timeCode;
let img;
let img2;
let ecart = 100;


let imgFleur;
let step = 8; 
let pixelsData = [];


let showImage = true;
let squares = [];


let motifActif = 1;
let effaceProgressif = 1;
let temps = 0;
let lissage = 0.5;
let zoom = 0.005;

function preload() {

  sound = loadSound('sound/retro-game-music-short-245228.mp3');
  img = loadImage('Image/Super Mario Bros.jpeg');
  img4 = loadImage('Image/Mario4.avif');
  imgFleur = loadImage('Image/fleur.png'); 

}

function setup() {

  colorMode(HSL);
  createCanvas(windowWidth, windowHeight);
  amp = new p5.Amplitude();
  img.filter(GRAY);

  createCanvas(windowWidth, windowHeight);
  colorMode(HSL);
  
  img4 = loadImage('Image/Mario4.avif');
  
  
  for (let i = 0; i < 500; i++) {  
    squares.push({
      x: random(width),
      y: random(height),
      size: random(5, 20),
      color: random(['red','green','blue']),
      life: random(30, 100) 
    });
  }
}

createCanvas(windowWidth, windowHeight);

  colorMode(HSL);
  noStroke();
  amp = new p5.Amplitude();

  imgFleur.loadPixels();
 
  for (let y = 0; y < imgFleur.height; y++) {
    for (let x = 0; x < imgFleur.width; x++) {
      let index = 4 * (y * imgFleur.width + x);

      let r = imgFleur.pixels[index];
      let g = imgFleur.pixels[index + 1];
      let b = imgFleur.pixels[index + 2];
      
      let a = imgFleur.pixels[index + 3];
      if (a > 50) {

        pixelsData.push({
          x: x,
          y: y,
          r: r,
          g: g,
          b: b,
          baseY: y * step

        });

      }
    }
  }


function mousePressed() {

  if (!sound.isPlaying()) {
    sound.play();

  }

  }

function draw() {

  if (sound.isPlaying()) {
    timeCode = sound.currentTime();

  }

  background(255);

  if (motifActif === 0) grille0();
  if (motifActif === 1) grille1();
  if (motifActif === 2) grille2();
  if (motifActif === 3) grille3();
  if (motifActif === 4) grille4();
  if (motifActif === 5) grille5();
  if (motifActif === 6) grille6();
  if (motifActif === 7) grille7();
  if (motifActif === 8) grille8();
  if (motifActif === 9) grille9();
  
}

function keyPressed() {

  if (key === '0') motifActif = 0;
  if (key === '1') motifActif = 1;
  if (key === '2') motifActif = 2;
  if (key === '3') motifActif = 3;
  if (key === '4') motifActif = 4;
  if (key === '5') motifActif = 5;
  if (key === '6') motifActif = 6;
  if (key === '7') motifActif = 7;
  if (key === '8') motifActif = 8;
  if (key === '9') motifActif = 9;
 
}

function windowResized() {

  resizeCanvas(windowWidth, windowHeight);

}


function grille0() { 

  let level = amp.getLevel(); 
  temps += level * lissage; 

  for (let x = marge; x < width - marge; x += grille) { 
  for (let y = marge; y < height - marge; y += grille) { 
      
      let paramX = x * zoom; let paramY = y * zoom; 
      let noise3d = noise(paramX, paramY, temps) * grille * 2; 
      
      
  fill(0); 
      
  ellipse(x, y, noise3d); 
  let filtre = noise(paramX, paramY, temps); 
  if (filtre > 0.7) { 
    fill(244, 100, 51); 
    ellipse(x, y, grille); } 

  else if (filtre > 0.7) { 
    
  fill(352, 100, 51); 
  ellipse(x, y, grille * 0.2); } 

  else if (filtre > 0.4) { 
  fill(88, 100, 50); 
  textSize(40); 
  text('M', x, y); 
  fill(352, 100, 51); 
  square(x, y, grille); } 
  else if (filtre > 0.2) { 
  fill(332, 100, 51); 
  square(x, y, noise3d); 
} 
} 
} 
}

function grille1() {


  let level = amp.getLevel();
  temps += level * lissage;

  background(0);

  for (let x = marge; x < width - marge; x += grille) {
    for (let y = marge; y < height - marge; y += grille) {
      let paramX = x * zoom;
      let paramY = y * zoom;
      let n = noise(paramX, paramY, temps);

      
      let angle = n * TWO_PI * 2;
      let sizeSquare = grille * 0.8;
      push();
      translate(x + grille / 2, y + grille / 2);
      rotate(angle);
      fill(64, 100, 50);
      square(-sizeSquare/2, -sizeSquare/2, sizeSquare);
      pop();

    
      let circleSize = map(n, 0, 1, 2, grille * 1.4);
      fill(315, 100, 50);
      ellipse(x + grille/2, y + grille/2, circleSize);
    }
  }
}


  function grille2() { 

    background(167, 100, 50); 

    let level = amp.getLevel(); 
    temps += level * 0.7; 

    for (let x = marge; x < width - marge; x += grille) { 

      beginShape(); 
      strokeWeight(2); 
      noFill(); 

      for (let y = marge; y < height - marge; y += grille) { 
        let paramX = x * zoom; let paramY = y * zoom; 
        let noise3d = noise(paramX, paramY, temps); 
        noise3d = map(noise3d, 0, 2, -ecart, ecart); 
        let s = noise(paramX, paramY, temps * 0.5); 

        fill (332, 100, 50) 
        if (s > 0.30 || y > height - grille - marge || y === marge) { 
        vertex(x + noise3d, y); 

  } 
} 
    endShape(); 
  
  } 
}



function grille3() {

  let ecart = 10;
  let level = amp.getLevel();
  temps += level * 0.10;

  background(255);
  image(img, 0, 0, width, height);
  filter(GRAY);

  noStroke();
  let nbFormes = 200;
  for (let i = 0; i < nbFormes; i++) {

    let x = random(width);
    let y = random(height);
    let s = random(10, 20);
    fill(random(360), 360, 50, 0.8);
    square(x, y, s);

  }
}

function grille4() {

  if (!img4) return;

  background(0);


  image(img4, 0, 0, width, height);


  for (let i = squares.length - 1; i >= 0; i--) {
    let s = squares[i];

    
    s.x += sin(frameCount * s.speedX) * 0.5; 
    s.y += cos(frameCount * s.speedY) * 0.5; 

    let sizeVariation = s.size * (0.85 + 0.4 * sin(frameCount * s.sizeSpeed));

    let alpha = 250 + 200 * sin(frameCount * s.alphaSpeed + i);


    fill(455, alpha);
    noStroke();
    square(s.x, s.y, sizeVariation);

    s.life--;

    if (s.life <= 0) {
      s.x = random(width);
      s.y = random(height);
      s.size = random(10, 20);
      s.life = random(50, 500);

      s.speedX = random(0.01, 0.05);
      s.speedY = random(0.01, 0.05);
      s.sizeSpeed = random(0.02, 0.08);
      s.alphaSpeed = random(0.02, 0.08);
    }
  }
}




function grille5() {


  background(135, 100, 50);

  let level = amp.getLevel();
  temps += level * 0.30;

  let step = 25;

  for (let x = 0; x < width; x += step) {
    for (let y = 0; y < height; y += step) {

      
      let n = noise(x * 0.05, y * 0.05, temps);
      let offsetX = map(n, 0, 1, -0.2, 0.2);
      let offsetY = map(n, 0, 1, -0.2, 0.2);
      let alpha = 60 + 20 * sin(frameCount * 0.0001 + x);
      let speed = map(amp.getLevel(), 0, 0.3, 0.001, 0.02);


      push();
      translate(x + offsetX, y + offsetY);

      let r = random();
      if (r < 0.3) {
      
        let alpha = 50 + 20 * sin(frameCount * 0.005 + x + y);
        fill(0, 100, 50, alpha);
        rect(0, 0, step, step, 2);
      } else if (r < 0.6) {
       
        let alpha = 200 + 30 * sin(frameCount * 0.1 + x + y);
        fill(30, 80, 40, alpha);
        rect(0, 0, step, step, 5);
      } else {
    
        let alpha = 200 + 50 * sin(frameCount * 0.1 + x + y);
        fill(60, 100, 50, alpha);
        ellipse(step / 2, step / 2, step * 0.5);
      }



      pop();
      
    }
  }
}



function grille6() {

  background(330, 70, 40);

  let step = 40;

  for (let x = 0; x < width; x += step) {
    for (let y = 0; y < height; y += step) {

  
      let pulse = sin(frameCount * 0.3 + x) * 5;
      let c = map(pulse, -5, 5, 50, 70);

      fill(320, 80, c);
      rect(x + pulse / 2, y + pulse / 2, step - pulse, step - pulse, 6);
    }
  }
}





function grille7() {
  background(135, 100, 50);

  let step = 40;

  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {

      let waveX = sin(frameCount * 0.05 + y * 0.2) * 10;
      let waveY = cos(frameCount * 0.04 + x * 0.2) * 10;

      let posX = x + waveX;
      let posY = y + waveY;

      let hue = (frameCount * 2 + x * 3 + y * 2) % 360;
      fill(hue, 80, 50);

      let sizeOffset = map(sin(frameCount * 0.03 + x * 0.1 + y * 0.1), -1, 1, step * 0.8, step * 1.2);

      rect(posX, posY, sizeOffset, sizeOffset, 5);
    }
  }
}



function grille8() {

  if (!imgFleur) return;

  background(0);

  let step = 12;
  
  let imgWidth = 80;
  let imgHeight = floor((imgFleur.height / imgFleur.width) * imgWidth);
  let resizedImg = imgFleur.get();
  resizedImg.resize(imgWidth, imgHeight);
  resizedImg.loadPixels();

  
  let offsetX = width / 2 - (imgWidth * step) / 2;
  let offsetY = height / 2 - (imgHeight * step) / 2;
  translate(offsetX, offsetY);

  for (let y = 0; y < imgHeight; y++) {
    for (let x = 0; x < imgWidth; x++) {
      let idx = 4 * (y * imgWidth + x);
      let r = resizedImg.pixels[idx];
      let g = resizedImg.pixels[idx + 1];
      let b = resizedImg.pixels[idx + 2];
      let a = resizedImg.pixels[idx + 3];

      if (a > 50) {
        let h, s = 80, l;

        if (r > 200 && g > 200 && b > 200) {
          fill(0);
        } else {
         
          let hueShift = frameCount * 1.5 + x * 2 + y * 2;
          h = (map(r + g + b, 0, 765, 0, 360) + hueShift) % 360;

          let clignotSpeed = 0.3 + 0.3 * sin(x * 0.1 + y * 0.1);
         let blink = sin(frameCount * clignotSpeed + x + y) * 0.5 + 0.5;
          l = lerp(10, 90, blink);

          fill(h, s, l);
        }

        noStroke();

        let sizeOffset = step * (0.5 + random() * 1.5);
        let offsetShakeX = random(-2, 2);
        let offsetShakeY = random(-2, 2);

        rect(x * step + offsetShakeX, y * step + offsetShakeY, sizeOffset, sizeOffset, 2);

      }
    }
  }
}



function grille9() {

  let level = amp.getLevel();
  temps += level * lissage;

  background(255);

  let couleurs = ['blue', 'green', 'yellow', 'red'];
  
  for (let x = marge; x < width - marge; x += grille) {
    for (let y = marge; y < height - marge; y += grille) {

      let paramX = x * zoom;
      let paramY = y * zoom;
      let noise3d = noise(paramX, paramY, temps) * 360;

      push();
      translate(x, y);
      rotate(noise3d);

      fill(random(couleurs));
      square(0, 0, grille);

      pop();
    }
  }
}