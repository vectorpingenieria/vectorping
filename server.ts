import 'dotenv/config';
import express from 'express';
import multer from 'multer';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';
import {
  dispatchContactEmail,
  getMailConfigStatus,
  uploadMiddleware,
  type UploadedAttachment,
} from './server/contactService.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.disable('x-powered-by');
  app.use(express.json({limit: '1mb'}));

  app.get('/api/health', (_req, res) => {
    res.json({ok: true, service: 'Vector Plus Ingeniería', ...getMailConfigStatus()});
  });

  app.get('/api/contact', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({ok: true, ...getMailConfigStatus()});
  });

  app.post('/api/contact', (req, res) => {
    const upload = uploadMiddleware.array('attachments', 5);
    upload(req, res, async (err) => {
      if (err) {
        if (err instanceof multer.MulterError) {
          const msg =
            err.code === 'LIMIT_FILE_SIZE'
              ? 'Uno de los archivos supera el tamaño máximo permitido de 5 MB.'
              : err.code === 'LIMIT_FILE_COUNT'
                ? 'Puedes adjuntar un máximo de 5 archivos por solicitud.'
                : 'Error al procesar los archivos adjuntos.';
          res.status(400).json({ok: false, code: 'VALIDATION_ERROR', message: msg});
          return;
        }
        res.status(400).json({
          ok: false,
          code: 'VALIDATION_ERROR',
          message: err instanceof Error ? err.message : 'Archivo adjunto no válido.',
        });
        return;
      }

      const rawFiles = Array.isArray(req.files) ? req.files : [];
      const attachments: UploadedAttachment[] = rawFiles.map((file) => ({
        originalName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        buffer: file.buffer,
      }));

      const result = await dispatchContactEmail((req.body || {}) as Record<string, unknown>, attachments);
      res.status(result.status).json(result);
    });
  });

  if (!isProd) {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Servidor Vector Plus Ingeniería activo en puerto ${port}`);
  });
}

startServer();
