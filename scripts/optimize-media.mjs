import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const STAGING_DIR = path.join(ROOT, '.media_staging');
const OUT_DIR = path.join(PUBLIC_DIR, 'media');

await fs.mkdir(OUT_DIR, { recursive: true });

const jobs = [
  // Existing public assets
  { src: path.join(PUBLIC_DIR, 'profil.png'), out: 'profil-old.webp', maxW: 800, q: 82 },
  { src: path.join(PUBLIC_DIR, 'stage_tokyo_1.jpg'), out: 'stage-tokyo-1.webp', maxW: 1600, q: 80 },
  { src: path.join(PUBLIC_DIR, 'stage_tokyo_2.jpg'), out: 'stage-tokyo-2.webp', maxW: 1600, q: 80 },
  { src: path.join(PUBLIC_DIR, 'stage_tokyo_3.jpg'), out: 'stage-tokyo-3.webp', maxW: 1600, q: 82 },
  { src: path.join(PUBLIC_DIR, 'TFT.jpg'), out: 'tft-matrix.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'antenne.jpg'), out: 'antenne-hb9cv.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'robot.png'), out: 'robot-sumo.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'kah.jpg'), out: 'kart-helice.webp', maxW: 1200, q: 84 },
  { src: path.join(PUBLIC_DIR, 'tdb.jpg'), out: 'thermometre-bain.webp', maxW: 1200, q: 84 },
  { src: path.join(PUBLIC_DIR, 'flipper.png'), out: 'flipper-addams.webp', maxW: 1400, q: 80 },
  { src: path.join(PUBLIC_DIR, '2048_et_snake.png'), out: 'ia-snake-2048.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'enphase.png'), out: 'iot-enphase.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'hypixel.png'), out: 'market-hypixel.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'solvia.jpg'), out: 'saas-solvia.webp', maxW: 1400, q: 82 },
  { src: path.join(PUBLIC_DIR, 'kicad_schema.png'), out: 'kicad-schema.webp', maxW: 1600, q: 84 },
  { src: path.join(PUBLIC_DIR, 'code.png'), out: 'code-lowlevel.webp', maxW: 1400, q: 80 },
  { src: path.join(PUBLIC_DIR, 'running.jpg'), out: 'running.webp', maxW: 1200, q: 80 },
  { src: path.join(PUBLIC_DIR, 'GEII.jpg'), out: 'logo-geii.webp', maxW: 400, q: 85 },

  // Newly downloaded Drive visuals
  { src: path.join(STAGING_DIR, 'portrait_hd.png'), out: 'portrait.webp', maxW: 900, q: 84 },
  { src: path.join(STAGING_DIR, 'tokyo_board_schema.png'), out: 'tokyo-board-schema.webp', maxW: 1800, q: 84 },
  { src: path.join(STAGING_DIR, 'radiogonio_hw1.jpg'), out: 'radiogonio-hw1.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'radiogonio_hw2.jpg'), out: 'radiogonio-hw2.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'graves_meteor_1.png'), out: 'graves-meteor-1.webp', maxW: 1500, q: 85 },
  { src: path.join(STAGING_DIR, 'graves_meteor_2.png'), out: 'graves-meteor-2.webp', maxW: 1500, q: 85 },
  { src: path.join(STAGING_DIR, 'aquastat_cabinet.jpg'), out: 'aquastat-cabinet.webp', maxW: 1500, q: 84 },
  { src: path.join(STAGING_DIR, 'aquastat_wiring.jpg'), out: 'aquastat-wiring.webp', maxW: 1500, q: 84 },
  { src: path.join(STAGING_DIR, 'maif_extraction.png'), out: 'maif-extraction.webp', maxW: 1400, q: 85 },
  { src: path.join(STAGING_DIR, 'maif_f1.png'), out: 'maif-f1.webp', maxW: 1400, q: 85 },
  { src: path.join(STAGING_DIR, 'maif_yolo.png'), out: 'maif-yolo.webp', maxW: 1500, q: 82 },
  { src: path.join(STAGING_DIR, 'maif_car_result.jpg'), out: 'maif-car-result.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'jrc_sim_uart.png'), out: 'jrc-sim-uart.webp', maxW: 1400, q: 85 },
  { src: path.join(STAGING_DIR, 'sumo_real_1.jpg'), out: 'sumo-real-1.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'sumo_real_2.jpg'), out: 'sumo-real-2.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'sumo_grafcet.png'), out: 'sumo-grafcet.webp', maxW: 1400, q: 85 },
  { src: path.join(STAGING_DIR, 'tdb_real.jpg'), out: 'tdb-real.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'tdb_schema.png'), out: 'tdb-schema.webp', maxW: 1500, q: 84 },
  { src: path.join(STAGING_DIR, 'flipper_diagram.jpg'), out: 'flipper-diagram.webp', maxW: 1400, q: 82 },
  { src: path.join(STAGING_DIR, 'digitalexpress_logo.png'), out: 'logo-digitalexpress.webp', maxW: 512, q: 88 },
  { src: path.join(STAGING_DIR, 'solvia_logo.png'), out: 'logo-solvia.webp', maxW: 512, q: 88 },
  { src: path.join(STAGING_DIR, 'rof_editor_blocks.png'), out: 'digitalexpress-editor.webp', maxW: 1400, q: 84 },
];

let totalBefore = 0;
let totalAfter = 0;

for (const job of jobs) {
  try {
    const statBefore = await fs.stat(job.src);
    const outPath = path.join(OUT_DIR, job.out);
    await sharp(job.src)
      .rotate()
      .resize({ width: job.maxW, withoutEnlargement: true })
      .webp({ quality: job.q, effort: 5 })
      .toFile(outPath);
    const statAfter = await fs.stat(outPath);
    totalBefore += statBefore.size;
    totalAfter += statAfter.size;
    console.log(
      `OK ${job.out.padEnd(28)} ${(statBefore.size / 1024).toFixed(0).padStart(6)} KB -> ${(statAfter.size / 1024).toFixed(0).padStart(5)} KB`
    );
  } catch (err) {
    console.warn(`SKIP ${job.out}: ${err.message}`);
  }
}

console.log(
  `\nTOTAL: ${(totalBefore / 1024 / 1024).toFixed(2)} MB -> ${(totalAfter / 1024 / 1024).toFixed(2)} MB (-${((1 - totalAfter / Math.max(totalBefore, 1)) * 100).toFixed(1)}%)`
);
