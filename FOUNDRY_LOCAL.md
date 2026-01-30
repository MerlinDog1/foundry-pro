# Foundry Pro: Local Setup Guide

This guide explains how to set up the **Foundry Pro** vectorization pipeline on your local machine to work with the UI.

## Prerequisites

1.  **Node.js (v20+):** Required to run the Next.js UI.
2.  **Python 3.10+:** Required for the `vtracer` wrapper and image processing.
3.  **VTracer CLI:** The core vectorization engine.
    - Install via Rust/Cargo: `cargo install vtracer`
    - Or download the binary from [visioncortex/vtracer](https://github.com/visioncortex/vtracer).
4.  **Google Gemini API Key:** Required for the "Nano Banana" AI redrawing step.

## Pipeline Architecture

The UI communicates with the following scripts (included in the repo):

- `slicer.py`: Chops high-res images into manageable tiles.
- `generate_image.py`: Sends tiles to Gemini 3 Pro for redrawing.
- `pro_foundry_v8.py`: Performs the high-precision V8 spline trace.
- `svg_stitcher.py`: Reassembles the vector tiles into a seamless master.

## Local Configuration

1.  Clone the repository: `git clone https://github.com/MerlinDog1/foundry-pro.git`
2.  Install frontend dependencies: `npm install`
3.  Set up your `.env.local`:
    ```env
    GEMINI_API_KEY=your_key_here
    ```
4.  **Wiring Status:** The UI is now **fully connected** to the Python scripts! When you upload an image and hit "Initialize Pipeline", it will execute `slicer.py` and `pro_foundry_v8.py` directly on your machine and stream the logs to the Teto console.

5.  Run the development server: `npm run dev`

## Notes on "Foundry V9"
The experimental V9 engine uses a Dual-Channel strategy (Deep Ink + Fine Texture). This requires significant RAM (16GB+) for large mosaics. For local use, ensure your machine has sufficient headroom or use the "Tiled" mode in the UI settings.
