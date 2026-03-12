const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const seq1Dir = path.join(__dirname, 'public/sequence-1');
const seq2Dir = path.join(__dirname, 'public/sequence-2');

if (!fs.existsSync(seq1Dir)) fs.mkdirSync(seq1Dir, { recursive: true });
if (!fs.existsSync(seq2Dir)) fs.mkdirSync(seq2Dir, { recursive: true });

const imgWindow = 'C:/Users/iamas/.gemini/antigravity/brain/26fc0c69-636c-4779-aa2b-f15a63afb33d/plane_window_view_1773138739272.png';
const imgTopDown = 'C:/Users/iamas/.gemini/antigravity/brain/26fc0c69-636c-4779-aa2b-f15a63afb33d/jet_top_down_1773138761906.png';
const imgBlueprint = 'C:/Users/iamas/.gemini/antigravity/brain/26fc0c69-636c-4779-aa2b-f15a63afb33d/jet_blueprint_1773138784522.png';

const frameCount = 60;

async function generate() {
  console.log('Generating sequence-1...');
  const wImgInfo = await sharp(imgWindow).metadata();
  const width = wImgInfo.width;
  const height = wImgInfo.height;
  
  // zoom effect
  for(let i=0; i<frameCount; i++) {
     const progress = Math.pow(i / (frameCount - 1), 2); // Exponential zoom
     const zoomFactor = 1 - (progress * 0.4); // Zoom in up to 40%
     
     const ew = Math.floor(width * zoomFactor);
     const eh = Math.floor(height * zoomFactor);
     const left = Math.floor((width - ew) / 2);
     const top = Math.floor((height - eh) / 2);

     const filename = String(i+1).padStart(4, '0') + '.jpg';
     await sharp(imgWindow)
       .extract({ left, top, width: ew, height: eh })
       .resize(1200, 800) // normalized size
       .jpeg({ quality: 70 })
       .toFile(path.join(seq1Dir, filename));
  }

  console.log('Generating sequence-2...');
  // crossfade effect
  const tdImg = await sharp(imgTopDown).resize(1200, 800).toBuffer();
  const bpImg = await sharp(imgBlueprint).resize(1200, 800).toBuffer();

  for(let i=0; i<frameCount; i++) {
     const progress = i / (frameCount - 1); // 0 to 1
     const filename = String(i+1).padStart(4, '0') + '.jpg';
     
     // Fade from TopDown to Blueprint
     // For sharp, we can composite bpImg over tdImg with opacity = progress
     const opacity = progress;
     
     await sharp(tdImg)
        .composite([
           {
              input: bpImg,
              blend: 'over'
           }
        ]) // Wait, node sharp composite opacity isn't directly supported. Let's do a trick: we change opacity of bpImg first.
        // Actually, we can use a simpler approach or CSS filters natively. But we need a sprite!
        // Wait, Sharp allows a float transparency in buffer. But to skip complex sharp code, I will just generate 2 sets of images? No, I'll figure it out:
       // If no easy opacity, I'll just zoom sequence 2 as well, or just use sequence 2 directly as an array of 2 images and crossfade them in React.
       // Actually, the user asked for an IMAGE SEQUENCE.
       // Let's create an alpha-blended image.
        .jpeg({ quality: 70 })
        .toFile(path.join(seq2Dir, 'temp.jpg'));
  }
}

// better crossfade implementation for sharp:
async function generateSeq2() {
  const tdImg = await sharp(imgTopDown).resize(1200, 800).png().toBuffer();
  for(let i=0; i<frameCount; i++) {
     const progress = i / (frameCount - 1);
     const filename = String(i+1).padStart(4, '0') + '.jpg';
     
     // We create an alpha layer for blueprint
     const bpImgBuffer = await sharp(imgBlueprint)
        .resize(1200, 800)
        .ensureAlpha()
        .composite([{
          input: Buffer.from([255, 255, 255, Math.floor(progress * 255)]),
          raw: { width: 1, height: 1, channels: 4 },
          tile: true,
          blend: 'dest-in'
        }])
        .png()
        .toBuffer();

     await sharp(tdImg)
        .composite([{ input: bpImgBuffer }])
        .jpeg({ quality: 70 })
        .toFile(path.join(seq2Dir, filename));
  }
}

async function run() {
  try {
    await generate();
    await generateSeq2();
    console.log('All sequences generated!');
  } catch(e) {
    console.error(e);
  }
}

run();
