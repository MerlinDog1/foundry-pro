import { NextRequest, NextResponse } from 'next/server';
import { spawn } from 'child_process';
import path from 'path';
import fs from 'fs/promises';
import { existsSync } from 'fs';

export async function POST(req: NextRequest) {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const sendLog = (message: string, type: string = 'info') => {
        controller.enqueue(encoder.encode(JSON.stringify({ message, type }) + '\n'));
      };

      try {
        const formData = await req.formData();
        const image = formData.get('image') as File;
        const tileSize = formData.get('tileSize') as string;
        const overlap = formData.get('overlap') as string;
        const vectorEngine = formData.get('vectorEngine') as string;

        if (!image) {
          sendLog('Error: No image provided', 'error');
          controller.close();
          return;
        }

        const projectRoot = process.cwd();
        const scriptsDir = path.join(projectRoot, 'public', 'scripts');
        const workDir = path.join(projectRoot, 'public', 'temp_work');
        
        if (!existsSync(workDir)) await fs.mkdir(workDir, { recursive: true });

        const inputPath = path.join(workDir, 'input_source.png');
        const buffer = Buffer.from(await image.arrayBuffer());
        await fs.writeFile(inputPath, buffer);

        sendLog(`Teto: Initializing slice for ${image.name}...`, 'info');

        // 1. Slicing
        // ... (rest same)
        
        const outputSvg = path.join(workDir, 'output.svg');
        const vectorProc = spawn('python3', [
          path.join(scriptsDir, 'pro_foundry_v8.py'),
          inputPath,
          outputSvg
        ]);

        for await (const data of vectorProc.stdout) {
          const line = data.toString().trim();
          if (line) sendLog(`Teto: ${line}`, 'info');
        }

        sendLog('Teto: Finalizing vector reassembly...', 'success');
        
        // Final Path
        controller.enqueue(encoder.encode(JSON.stringify({ 
          message: 'Complete', 
          type: 'success',
          resultUrl: '/temp_work/output.svg' 
        }) + '\n'));
        
        controller.close();
      } catch (error: any) {
        sendLog(`Error: ${error.message}`, 'error');
        controller.close();
      }
    }
  });

  return new NextResponse(stream, {
    headers: {
      'Content-Type': 'application/x-ndjson',
      'Cache-Control': 'no-cache',
    },
  });
}
