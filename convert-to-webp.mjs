
import sharp from "sharp";
import fs from "fs/promises";
import path from "path";

const inputFolder = process.argv[2] || "public/assets/images";

const outputFolder = `${inputFolder}-webp`;

const supportedExtensions = [
  ".jpg",
  ".jpeg",
  ".png",
  ".avif",
  ".tiff",
  ".bmp",
];

async function getImages(folder) {
  const entries = await fs.readdir(folder, {
    withFileTypes: true,
  });

  let images = [];

  for (const entry of entries) {
    const fullPath = path.join(folder, entry.name);

    if (entry.isDirectory()) {
      images.push(...(await getImages(fullPath)));
    } else if (
      supportedExtensions.includes(
        path.extname(entry.name).toLowerCase()
      )
    ) {
      images.push(fullPath);
    }
  }

  return images;
}

async function convertImages() {
  try {
    await fs.access(inputFolder);

    const images = await getImages(inputFolder);

    if (images.length === 0) {
      console.log("No images found!");
      return;
    }

    console.log(`Found ${images.length} images.\n`);

    for (const image of images) {
      const relativePath = path.relative(inputFolder, image);

      const outputPath = path.join(
        outputFolder,
        relativePath.replace(/\.[^.]+$/, ".webp")
      );

      await fs.mkdir(path.dirname(outputPath), {
        recursive: true,
      });

      await sharp(image)
        .rotate()
        .webp({
          quality: 82,
          effort: 6,
        })
        .toFile(outputPath);

      console.log(`Converted: ${relativePath}`);
    }

    console.log("\nAll images converted successfully!");
    console.log(`Output folder: ${outputFolder}`);
  } catch (error) {
    console.error("Conversion failed:", error.message);
  }
}

convertImages();
