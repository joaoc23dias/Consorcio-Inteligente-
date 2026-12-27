import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt = 'João Dias | Consórcio Inteligente · Consórcio estratégico em Mococa e região';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const fonts = join(process.cwd(), 'node_modules/@fontsource');
  const [serif, sans, foto] = await Promise.all([
    readFile(join(process.cwd(), 'app/og/instrument-serif-400.ttf')),
    readFile(join(fonts, 'montserrat/files/montserrat-latin-600-normal.woff')),
    readFile(join(process.cwd(), 'public/joao-og.jpg')),
  ]);
  const fotoSrc = `data:image/jpeg;base64,${foto.toString('base64')}`;

  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', background: '#F3EFE6' }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 64px', width: 720 }}>
          <div style={{ fontFamily: 'Montserrat', fontSize: 18, color: '#8A6A2F' }}>
            Consórcio estratégico pela HS Consórcios
          </div>
          <div style={{ fontFamily: 'Instrument', fontSize: 72, lineHeight: 1, color: '#1E4A3D', marginTop: 20 }}>
            O consórcio certo começa pelo seu objetivo, não pela parcela.
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 36 }}>
            <div style={{ width: 40, height: 2, background: '#1E4A3D', marginRight: 16 }} />
            <div style={{ fontFamily: 'Montserrat', fontSize: 22, color: '#1E4A3D' }}>João Dias | Consórcio Inteligente</div>
          </div>
          <div style={{ fontFamily: 'Montserrat', fontSize: 15, color: '#56695F', marginTop: 12 }}>
            Gaia Group · Representante exclusiva da HS Consórcios
          </div>
        </div>
        <img src={fotoSrc} width={480} height={630} style={{ objectFit: 'cover' }} alt="" />
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Instrument', data: serif, weight: 400, style: 'normal' },
        { name: 'Montserrat', data: sans, weight: 600, style: 'normal' },
      ],
    }
  );
}
